import { useState } from "react";


export default function CreateCommnetBox() {
    const [content, setContent] = useState("")
    const [error, setError] = useState("")

    return (
        <div className="rounded-xl border bg-card p-4 shadow-sm space-y-3">
            <textarea
                rows={3}
                value={content}
                onChange={(e) => {setContent(e.target.value)}}
                placeholder="Reply..."
                className="w-full resize-none rounded-lg border bg-background px-3 py-2 text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
            />
        { error && <p className="text-sm text-destructive text-center">{error}</p> }
        </div>
    )
}