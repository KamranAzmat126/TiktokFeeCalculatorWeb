import type { LucideIcon } from "lucide-react"

type SectionHeadingProps = {
  icon: LucideIcon
  title: string
  description: string
}

function SectionHeading({icon: Icon , title, description}: SectionHeadingProps){      
    return(
      <div className="flex items-center gap-3  border-blue-100 pb-4">
        <div className="rounded-xl bg-gradient-to-br from-sky-100 to-blue-200 p-3 text-blue-700">
          <Icon size={25} />
        </div>
        <div>
          <h2 className="text-xl font-bold text-blue-950">
            {title}
          </h2>
          <p className="mt-1 text-sm text-blue-900">
            {description}
          </p>
        </div>
      </div>
    )
}

export default SectionHeading