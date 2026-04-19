import { useNavigate } from "react-router-dom";


export default function RightSidebar({ hashtags }: { hashtags: string[] }) {
    const navigate = useNavigate();

    const handleTags = async (tag: string) => {
        navigate(`/tendencias/${tag}`)
    }

    return (
        <aside className="sticky top-6 flex flex-col gap-3">
            <p className="px-3 text-sm font-semibold">Tendencias</p>
            {hashtags.length === 0 && (
                <p className="px-3 text-xs text-muted-foreground">Sin tendencias</p>
            )}
            {hashtags.map((tag) => (
                <button
                    key={tag}
                    onClick={() => {handleTags(tag)}}
                    className="px-3 py-1.5 text-left text-sm text-primary hover:bg-muted transition-colors"
                >
                    #{tag}
                </button>
            ))}
        </aside>
    );
}
