export default function Heading({ title, subTitle }: { title: string; subTitle: string }) {
  return (
    <div className="py-2 text-center heading">
      <h1>{title}</h1>
      {/* {subTitle && (<span className="text-muted">{subTitle}</span>)} */}
    </div>
  )
}
