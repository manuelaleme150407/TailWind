interface QuoteCardProps{
    content: string;
    id: number;
}

export default function QuoteCard({content, id}: QuoteCardProps) {
  return (
    <div className="bg-white max-w-lg text-center p-6 mb-6 rounded-2xl shadow-xl border border-gray-200">
        <p className="text-lg font-medium text-gray-700 italic">
            "{content}"
        </p>
         <p className="text-lg font-medium text-gray-700 italic">
            {id}
        </p>

    </div>
  )
}