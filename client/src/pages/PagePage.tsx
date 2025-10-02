import { useParams } from "react-router-dom"
import { toast } from "react-toastify"
import Heading from "../components/Heading"
import { usePage } from "../hooks"
import NotFoundPage from "./NotFoundPage"

export default function PagePage() {
  const { slug } = useParams()
  const { isError, error, page } = usePage(slug as string)

  if (isError) {
    if (error.response.status === 404) {
      return <NotFoundPage />
    }

    toast.error(error.message)
  }

  return (
    <>
      <section className="relative pt-10">
        <div className="absolute left-1/2 top-0 -z-10 flex -translate-x-1/2 -translate-y-1/2 max-lg:max-w-full max-md:hidden">
          <div className="h-[442px] w-[442px] rounded-full bg-primary-200/20 blur-[145px]"></div>
          <div className="-ml-[170px] h-[442px] w-[442px] rounded-full bg-primary-200/25 blur-[145px]"></div>
          <div className="-ml-[170px] h-[442px] w-[442px] rounded-full bg-primary-200/20 blur-[145px]"></div>
        </div>
        <div className="absolute left-1/2 top-1/2 -z-10 flex -translate-x-1/2 -translate-y-1/2 max-lg:max-w-full max-md:hidden">
          <div className="h-[442px] w-[442px] rounded-full bg-primary-200/20 blur-[145px]"></div>
          <div className="-ml-[170px] h-[442px] w-[442px] rounded-full bg-primary-200/25 blur-[145px]"></div>
          <div className="-ml-[170px] h-[442px] w-[442px] rounded-full bg-primary-200/20 blur-[145px]"></div>
        </div>
        <div className="absolute left-1/2 bottom-0 -z-10 flex -translate-x-1/2 -translate-y-1/2 max-lg:max-w-full max-md:hidden">
          <div className="h-[442px] w-[442px] rounded-full bg-primary-200/20 blur-[145px]"></div>
          <div className="-ml-[170px] h-[442px] w-[442px] rounded-full bg-primary-200/25 blur-[145px]"></div>
          <div className="-ml-[170px] h-[442px] w-[442px] rounded-full bg-primary-200/20 blur-[145px]"></div>
        </div>
        <Heading title={page.title} subTitle={`Home > ${page.title}`}></Heading>

        <article
          className="container my-5 px-5"
          style={{ minHeight: "300px", minWidth: "50%" }}
          dangerouslySetInnerHTML={{ __html: page.content }}
        ></article>
      </section>
    </>
  )
}
