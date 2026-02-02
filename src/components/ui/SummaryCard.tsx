export function SummaryCard({
    title,
    value,
}:{
    title: string,
    value: string,
}){
    return(
      <div className= "rounded-lg border text-center p-4">
        <p className="text-sm text-gray-500">{title}</p>
        <p className="mt-1 text-xl font-semibold">{value}</p>
      </div>
    )
}