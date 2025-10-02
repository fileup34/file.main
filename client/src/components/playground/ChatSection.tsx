import { DEMO_SUBSCRIPTION } from "@/utils";
import { ChatMessage, ChatMessageType } from "@/utils/types";
import { clearChatHistory, stopPrompt } from "@api/account";
import SuperButton from "@components/SuperButton";
import TablerIcon from "@components/TablerIcon";
import useChatRoom from "@hooks/account";
import { useDemo, useNaiveLocalStorage, useScrollToRef } from "@hooks/index";
import { IconPlayerStopFilled, IconSend, IconTrash } from "@tabler/icons-react";
import { useCallback, useEffect, useState } from "react";
import { OverlayTrigger, Tooltip } from "react-bootstrap";
import { useQueryClient } from "react-query";
import { toast } from "react-toastify";
import AIMessage from "./AIMessage";
import UserMessage from "./UserMessage";

export default function ChatSection({ uuid }: { uuid: string }) {
  const { isDemo } = useDemo();
  const [getDemoSubscription, setDemoSubscription] = useNaiveLocalStorage("demo_sub", DEMO_SUBSCRIPTION);
  const demoSubscription = getDemoSubscription();

  const queryClient = useQueryClient();
  const { isError, error, chat } = useChatRoom(uuid);
  const [chatHistory, setChatHistory] = useState<ChatMessage[]>([]);
  const [prompt, setPrompt] = useState("");
  const [isSending, setSending] = useState(false);
  const [isClearingChatHistory, setClearingChatHistory] = useState(false);
  const [isStreaming, setIsStreaming] = useState(false);
  const [promptRef, scrollToPrompt] = useScrollToRef<HTMLDivElement>();

  useEffect(() => {
    if (chat) {
      let messages: ChatMessage[] = [];
      chat.chat_history.forEach((message: ChatMessageType, i: number) => {
        if (message.type === "ai")
          messages.push(<AIMessage key={i} type="content" content={message.content} />);
        else if (message.type === "typing")
          messages.push(<AIMessage key={i} type="typing" content={message.content} />);
        else
          messages.push(<UserMessage key={i} content={message.content} />);
      });

      setChatHistory(messages);
    } else {
      setChatHistory([]);
    }

    scrollToPrompt();
  }, [chat]);

  useEffect(() => {
    scrollToPrompt();
  }, []);

  const handleSubmit = useCallback(async (e: any) => {
    e.preventDefault();
    if (!prompt.trim()) {
      return toast.warning("Please ask something.");
    }

    if (isDemo && demoSubscription?.questions <= 0) {
      return toast.warning("The demo quota is exceeded, please wait 12 hours 🙏");
    }

    setSending(true);
    setIsStreaming(false);

    setChatHistory(chatHistory => [
      ...chatHistory,
      <UserMessage key={Date.now()} content={prompt} />,
      <AIMessage key={Date.now() + 1} type="typing" content="" />
    ]);
    setPrompt("");
    scrollToPrompt();

    try {
      await fetch(`https://file-energy-api.vercel.app/api/chat/${uuid}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ message: prompt }),
      });

      const eventSource = new EventSource(`https://file-energy-api.vercel.app/api/chat/${uuid}?stream=true`);
      
      eventSource.onmessage = function (event) {
        setIsStreaming(true);
        try {
          const data = JSON.parse(event.data);
          let content = typeof data.content === 'string' ? data.content : JSON.stringify(data.content);

          setChatHistory(chatHistory => {
            const newChatHistory = [...chatHistory];
            const lastMessage = newChatHistory[newChatHistory.length - 1];
            if (lastMessage.props.type === "typing") {
              newChatHistory[newChatHistory.length - 1] = <AIMessage key={lastMessage.key} type="content" content={content} />;
            } else {
              newChatHistory[newChatHistory.length - 1] = <AIMessage key={lastMessage.key} type="content" content={lastMessage.props.content + content} />;
            }
            return newChatHistory;
          });
          scrollToPrompt();
        } catch (error) {
          console.error("Error parsing message data:", error);
        }
      };

      eventSource.onerror = function (error) {
        console.error("EventSource error:", error);
        eventSource.close();
        setSending(false);
        setIsStreaming(false);
      };

      eventSource.addEventListener("end", function () {
        eventSource.close();
        setSending(false);
        setIsStreaming(false);
        scrollToPrompt();
      });
    } catch (error) {
      console.error("Error in handleSubmit:", error);
      setSending(false);
      setIsStreaming(false);
    }
  }, [uuid, prompt, isDemo, demoSubscription]);

  const handleStop = useCallback(() => {
    stopPrompt(uuid).then(req => {
      console.log("prompt stopped");
    }).catch(err => {
      if (err.response?.status === 422 || err.response?.status === 400) {
        // Handle error if needed
      }
    }).finally(() => {
      setSending(false);
      setIsStreaming(false);
      setChatHistory(chatHistory => {
        const newChatHistory = [...chatHistory];
        if (newChatHistory[newChatHistory.length - 1].props.type === "typing") {
          return newChatHistory.slice(0, -1);
        }
        return newChatHistory;
      });
    });
  }, [uuid]);

  const handleClearChatHistory = useCallback(() => {
    setClearingChatHistory(true);

    clearChatHistory(uuid).then(req => {
      if (req.status === 204) {
        toast.success("Cleared successfully.");
        queryClient.invalidateQueries(`user.chat.${uuid}`);
        setChatHistory([]);
      } else {
        toast.warning("Something went wrong!");
      }
    }).catch(err => {
      toast.error(err);
    }).finally(() => {
      setClearingChatHistory(false);
    });
  }, [uuid]);

  if (isError) {
    toast.error(error as string);
  }

  return (
    <>
      <div className="chats flex-grow-1 d-flex align-items-end">
        <div className="container px-4">
          {chatHistory.map((message) => message)}
        </div>
      </div>
      <div className="container prompt-input d-flex gap-2 pt-5 pb-4 px-4" ref={promptRef}>
        <form onSubmit={handleSubmit} className="flex-grow-1">
          <input 
            type="text" 
            value={prompt} 
            onChange={(e) => setPrompt(e.target.value)} 
            className="form-control form-control-lg" 
            placeholder="Ask your document a question?" 
          />
        </form>

        <OverlayTrigger
          placement="top"
          delay={{ show: 250, hide: 400 }}
          overlay={(props) => (
            <Tooltip id="button-tooltip" {...props}>
              {isSending ? "Stop" : "Send"}
            </Tooltip>
          )}
        >
          <SuperButton 
            disabled={!prompt && !isSending} 
            className={["btn btn-sm send", (isSending ? "btn-danger" : "btn-primary")].join(" ")} 
            title={isSending ? "Stop" : "Send"} 
            onClick={(e: any) => {
              if (isSending) return handleStop();
              handleSubmit(e);
            }}
          >
            {isSending ? (
              <TablerIcon icon={IconPlayerStopFilled} />
            ) : (
              <TablerIcon icon={IconSend} />
            )}
          </SuperButton>
        </OverlayTrigger>

        <OverlayTrigger
          placement="top"
          delay={{ show: 250, hide: 400 }}
          overlay={(props) => (
            <Tooltip id="button-tooltip" {...props}>
              Clear Chat History
            </Tooltip>
          )}
        >
          <SuperButton 
            className="btn btn-outline-secondary clear-history" 
            isLoading={isClearingChatHistory} 
            title="Clear Chat History" 
            onClick={handleClearChatHistory}
          >
            <TablerIcon icon={IconTrash} />
          </SuperButton>
        </OverlayTrigger>
      </div>
    </>
  );
}