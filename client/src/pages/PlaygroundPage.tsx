// @ts-nocheck
import Logo from "@/components/Logo";
import SectionErrorBoundary from "@/components/SectionErrorBoundary";
import SectionSuspense from "@/components/SectionSuspense";
import { deleteChatRoom } from "@api/account";
import { uploadFile } from "@api/index";
import AvatarPalceholder from "@components/AvatarPalceholder";
import Dropzone, { onUploadProps } from "@components/Dropzone";
import SpinnerGrow from "@components/SpinnerGrow";
import TablerIcon from "@components/TablerIcon";
import ChatLabel from "@components/playground/ChatLabel";
import ChatSection from "@components/playground/ChatSection";
import BasePage from "./layouts/BasePage";
import {
  faBarsStaggered,
  faChevronRight,
  faPlus,
} from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { useCurrentSubscription, useUserChatRoomList } from "@hooks/account";
import { useUser } from "@hooks/auth";
import {
  useDemo,
  useEventListener,
  useLCInfo,
  useNaiveLocalStorage,
  useSettings,
} from "@hooks/index";
import { IconBolt, IconCloudUpload } from "@tabler/icons-react";
import {
  DEMO_SUBSCRIPTION,
  DEMO_SUBSCRIPTION_EXPIRE,
  getAvailableDocumentTypes,
  getAvailableDocumentTypesString,
} from "@utils/index";
import { useCallback, useEffect, useState } from "react";
import { FileRejection } from "react-dropzone";
import { Sidebar } from "react-pro-sidebar";
import { useQueryClient } from "react-query";
import { Link, useNavigate, useParams } from "react-router-dom";
import { toast } from "react-toastify";



export default function PlaygroundPage() {
  const { isDemo } = useDemo();
  const { user } = useUser();
  const [getDemoSubscription, setDemoSubscription] = useNaiveLocalStorage(
    "demo_sub",
    DEMO_SUBSCRIPTION
  );

  const onError = (rejectedFiles: FileRejection[]) => {
    toast.error("Invalid document!");
  };
  
  const onUpload = async ({
    files,
    setProgress,
    setIsSuccessUpload,
    resetDropzone,
    name,
    createChatRoom,
    setProcessing,
    subscription,
    isDemo,
    demoSubscription,
    setDemoSubscription,
    queryClient,
  }: onUploadProps) => {
    if (isDemo && demoSubscription.pdfs <= 0) {
      resetDropzone();
      return toast.warning("The demo quota is exceeded, please wait 12 hours 🙏");
    }
  
    if (!isDemo) {
      if (subscription?.status !== 1) {
        resetDropzone();
        return toast.warning("You need a valid subscription to continue.");
      } else if (subscription?.pdfs <= 0) {
        resetDropzone();
        return toast.warning("You have reached the maximum number of document uploads.");
      }
    }
  
    const formData = new FormData();
    formData.append('file', files[0]);
    formData.append('userId', user.id); 
  
    try {
      setProcessing(true);
      
      const res = await fetch('https://file-energy-api.vercel.app/api/upload-file', {
        method: 'POST',
        body: formData,
        headers: {
          'Accept': 'application/json',
        },
        onUploadProgress: (e) => {
          let perc = (e.loaded / e.total) * 100;
          setProgress(perc);
          if (perc >= 100) setProcessing(true);
        },
      });
  
      const data = await res.json();
  
      if (res.ok && !data.errors) {
        const { chat } = data;
        // Create a new chat room
        createChatRoom(chat.uuid, chat.title);
        setIsSuccessUpload(true);
  
        // to reset everything in the dropzone
        setTimeout(() => {
          resetDropzone();
        }, 5000);
  
        // for demo only
        if (isDemo) {
          setDemoSubscription((prev) => ({
            ...prev,
            pdfs: prev.pdfs - 1,
          }));
        }
  
        // invalidate subscription cache
        queryClient.invalidateQueries('user.subscription');
      } else {
        toast.error(data.message);
        resetDropzone();
      }
    } catch (err) {
      toast.error('An unexpected error occurred');
      resetDropzone();
    } finally {
      setProcessing(false);
    }
  };
  
  
  const demoSubscription = isDemo ? getDemoSubscription() : null;
  const { isExtendedLicense: isEL } = useLCInfo();

  const [toggled, setToggled] = useState(false);
  const [collapsed, setCollapsed] = useState(false);
  const [windowInnerWidth, setWindowInnerWidth] = useEventListener(
    "resize",
    window.innerWidth,
    () => window.innerWidth
  );

  const { subscription } = useCurrentSubscription({ suspense: true });

  const queryClient = useQueryClient();
  const navigate = useNavigate();
  const { uuid } = useParams();
  const [currentChatRoomUUID, setCurrentChatRoomUUID] = useState<string | null>(
    uuid ? uuid : null
  );

  const { isError, error, userChatRoomList } = useUserChatRoomList();
  const [isProcessing, setProcessing] = useState(false);

  useEffect(() => {
    if (uuid && uuid !== currentChatRoomUUID) setCurrentChatRoomUUID(uuid);
  }, [currentChatRoomUUID]);

  const handleChatLabelClick = useCallback(
    (uuid: string) => {
      setCurrentChatRoomUUID(uuid);
      setToggled(false);
      navigate(`/playground/${uuid}`);
    },
    [uuid]
  );

  const createChatRoom = useCallback(
    (uuid: string, title: string) => {
      queryClient.invalidateQueries("user.chat.list");
      setCurrentChatRoomUUID(uuid);
      navigate(`/playground/${uuid}`);
    },
    [uuid]
  );

  const handleChatRoomDeletion = useCallback(
    (uuid: string, callback: () => unknown) => {
      let nextUUID: string = "";
      if (userChatRoomList) {
        for (const chatroom of userChatRoomList) {
          if (chatroom?.uuid !== uuid) {
            nextUUID = chatroom?.uuid;
            break;
          }
        }
      }

      deleteChatRoom(uuid)
        .then((req) => {
          if (req.status === 204) {
            toast.success("Deleted successfully.");
            queryClient.invalidateQueries("user.chat.list").then(() => {
              if (nextUUID) {
                setCurrentChatRoomUUID(nextUUID);
                navigate(`/playground/${nextUUID}`);
              }
            });
          } else {
            toast.warning("Something went wrong!");
          }
        })
        .catch((err) => {
          toast.error(err);
        })
        .finally(() => {
          callback();
        });
    },
    [uuid, userChatRoomList]
  );

  useEffect(() => {
    if ((!uuid || !currentChatRoomUUID) && userChatRoomList.length) {
      setCurrentChatRoomUUID(userChatRoomList[0]?.uuid);
      navigate(`/playground/${userChatRoomList[0]?.uuid}`);
    } else if (userChatRoomList.length === 0) {
      setCurrentChatRoomUUID(null);
      navigate(`/playground`);
    }
  }, [uuid, userChatRoomList]);

  useEffect(() => {
    if (demoSubscription) {
      if (
        new Date().getTime() - demoSubscription?.created_at >
        DEMO_SUBSCRIPTION_EXPIRE * 60 * 60 * 1000
      ) {
        // 12 hours
        // reset the demo subscription
        setDemoSubscription(DEMO_SUBSCRIPTION);
      }
    }
  }, []);

  if (isError) {
    toast.error(error as string);
  }

  return (
    <>
      <BasePage>
        <div className="py-10 container flex w-full gap-5">
          <div style={{minWidth: 300}} className="min-h-full max-lg:col-span-5 max-md:order-1 max-md:col-span-full lg:col-span-4 ">
            <div className="rounded-medium bg-white p-2.5 shadow-nav">
              <div className="h-full bg-white p-4 max-md:px-4 relative" style={{ height: 984 }}>
                <div className="[&>*:not(:last-child)]:border-b [&>*:not(:last-child)]:border-dashed [&>*:not(:last-child)]:border-borderColor">
                  <div className="flex flex-col justify-between">
                    <div>
                      {!!userChatRoomList?.length &&
                        (subscription || demoSubscription) && (
                          <Dropzone
                            onUpload={onUpload}
                            onError={onError}
                            name="pdf-file"
                            extraOnUploadProps={{
                              createChatRoom,
                              setProcessing,
                              subscription,
                              isDemo,
                              demoSubscription,
                              setDemoSubscription,
                              queryClient,
                            }}
                            dropzoneOptions={{
                              accept: getAvailableDocumentTypes(),
                              maxSize: 50 * 1024 * 1024, // (in bytes) 50 MB
                            }}
                          >
                            {isProcessing ? (
                              <div className="text-center">
                                <b>
                                  <SpinnerGrow size="sm" /> Processing...
                                </b>
                              </div>
                            ) : collapsed ? (
                              <FontAwesomeIcon icon={faPlus} />
                            ) : (
                              <div className="text-center">
                                <b className="text-black">
                                  <FontAwesomeIcon icon={faPlus} /> New Chat
                                </b>
                                <p>
                                  Drag & Drop your Document
                                  <br />
                                  <small>
                                    ({getAvailableDocumentTypesString()})
                                  </small>
                                </p>
                              </div>
                            )}
                          </Dropzone>
                        )}

                      <div className="mt-3 mb-20">
                        {userChatRoomList?.map((chat, i) => {
                          let title =
                            chat.title.length <= 25
                              ? chat.title.substring(0, 25)
                              : `${chat.title.substring(0, 25)}...`;

                          return (
                            <ChatLabel
                              key={i}
                              title={title}
                              onClick={() => handleChatLabelClick(chat.uuid)}
                              onDelete={(callback: () => void) =>
                                handleChatRoomDeletion(chat.uuid, callback)
                              }
                              active={chat.uuid === currentChatRoomUUID}
                            />
                          );
                        })}
                      </div>
                    </div>

                    <div className="absolute bottom-0" style={{ maxWidth: "90%" }}>
                      {subscription && isEL && !isDemo && (
                        <>
                          <div className="quota mb-10">
                            <h4
                              style={{
                                textTransform: "none",
                                fontWeight: "bold",
                              }}
                            >
                              Balance
                            </h4>
                            <span>
                              <b>{subscription?.pdfs}</b> Documents
                            </span>
                            <br />
                            <span>
                              <b>{subscription?.questions}</b> Questions
                            </span>
                            <br />
                            <span>
                              <b>{subscription?.pdf_size}MB/doc.</b> Max
                              Document Size
                            </span>
                            <br />
                          </div>
                          {(subscription?.questions <= 20 ||
                            subscription?.pdfs <= 10) && (
                            <Link
                              to="/pricing"
                              className="btn btn-warning btn-lg btn-block mb-10"
                            >
                              <TablerIcon
                                icon={IconBolt}
                                stroke={1.5}
                                size={30}
                              />{" "}
                              Upgrade
                            </Link>
                          )}
                        </>
                      )}
                      {isDemo && (
                        <>
                          <div className="quota">
                            <small>- Quota limited for demo only.</small>
                            <br />
                            <small>- Quota reset every 12 hours.</small>
                            <h3 className="h6">Quota:</h3>
                            <span>
                              <b>{demoSubscription?.pdfs}</b> Documents left
                            </span>
                            <br />
                            <span>
                              <b>{demoSubscription?.questions}</b> Document
                              Questions left
                            </span>
                            <br />
                            <span>
                              Max Document Size:{" "}
                              <b>{subscription?.pdf_size}MB/doc</b>
                            </span>
                            <br />
                          </div>

                          {subscription &&
                            (subscription?.questions <= 20 ||
                              subscription?.pdfs <= 10) && (
                              <Link
                                to="/pricing"
                                className="btn btn-warning btn-lg btn-block"
                              >
                                <TablerIcon
                                  icon={IconBolt}
                                  stroke={1.5}
                                  size={30}
                                />{" "}
                                Upgrade
                              </Link>
                            )}
                        </>
                      )}

                      {user && (
                        <div
                          className="flex items-center justify-between border rounded border-gray p-2 cursor-pointer"
                          onClick={() => navigate("/account/settings")}
                        >
                          <div className="flex items-center">
                            <div className="mr-2">
                              <AvatarPalceholder
                                username={user.username}
                                size={45}
                              />
                            </div>

                            <div>
                              <b>{user.username}</b>
                              <br />
                              <span style={{ wordBreak: "break-all"}} className="opacity-50 font-xs">{user.email}</span>
                            </div>
                          </div>

                          <div className="mr-2">
                            <FontAwesomeIcon icon={faChevronRight} />
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="w-full max-lg:col-span-7 max-md:order-2 max-md:col-span-full lg:col-span-8 [&>*:not(:last-child)]:mb-8">
            <section className="playground-chat-section">
              {windowInnerWidth <= 768 && (
                <button
                  type="button"
                  onClick={() => setToggled((toggled) => !toggled)}
                  className="btn btn-light toggle-sidebar-button text-primary"
                >
                  <FontAwesomeIcon icon={faBarsStaggered} /> Chats
                </button>
              )}

              <section className="d-flex flex-column">
                {isEL ? (
                  subscription && (subscription?.status == 1 || isDemo) ? (
                    subscription?.questions <= 0 ? (
                      <div className="d-flex flex-column justify-content-start p-5">
                        Your subscription has reached its maximum usage.
                        <Link to="/pricing" className="btn btn-warning my-3">
                          Upgrade Now?
                        </Link>
                      </div>
                    ) : (
                      currentChatRoomUUID && (
                        <SectionErrorBoundary key={currentChatRoomUUID}>
                          <SectionSuspense>
                            <ChatSection
                              uuid={currentChatRoomUUID}
                              key={currentChatRoomUUID}
                            />
                          </SectionSuspense>
                        </SectionErrorBoundary>
                      )
                    )
                  ) : (
                    <div className="d-flex flex-column justify-content-start p-5 mt-3">
                      You need to have a plan in order to be able to use
                      the Playground section.
                      <Link to="/pricing" className="btn btn-warning my-3">
                        Purchase a plan now?
                      </Link>
                    </div>
                  )
                ) : (
                  currentChatRoomUUID && (
                    <SectionErrorBoundary key={currentChatRoomUUID}>
                      <SectionSuspense>
                        <ChatSection
                          uuid={currentChatRoomUUID}
                          key={currentChatRoomUUID}
                        />
                      </SectionSuspense>
                    </SectionErrorBoundary>
                  )
                )}

                {!currentChatRoomUUID && (
                  <div className="d-flex justify-content-center align-items-center h-100">
                    <div className="w-50">
                      {(subscription || demoSubscription) && (
                        <div className="text-center">
                          <h3 className="text-2xl mb-10 text-black">
                            Upload your Document to chat with.
                          </h3>
                          <Dropzone
                            onUpload={onUpload}
                            onError={onError}
                            name="pdf-file"
                            extraOnUploadProps={{
                              createChatRoom,
                              setProcessing,
                              subscription,
                              isDemo,
                              demoSubscription,
                              setDemoSubscription,
                              queryClient,
                            }}
                            dropzoneOptions={{
                              accept: getAvailableDocumentTypes(),
                              maxSize: 50 * 1024 * 1024, // (in bytes) 50 MB
                            }}
                          >
                            {isProcessing ? (
                              <div className="text-center">
                                <b>
                                  <SpinnerGrow size="sm" /> Processing...
                                </b>
                              </div>
                            ) : collapsed ? (
                              <FontAwesomeIcon icon={faPlus} />
                            ) : (
                              <div className="text-center">
                                <b>
                                  <TablerIcon
                                    icon={IconCloudUpload}
                                    size={40}
                                  />
                                  <br />
                                  Upload you Document
                                  <br />({getAvailableDocumentTypesString()})
                                </b>
                                <p>(Drag & Drop)</p>
                              </div>
                            )}
                          </Dropzone>
                        </div>
                      )}
                    </div>
                  </div>
                )}
              </section>
            </section>
          </div>
        </div>
      </BasePage>
    </>
  );
}
