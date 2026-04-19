import type { UserFound } from "@/types";
import { acceptFollowRequest, declineFollowRequest } from "../api/follows-api";
import {useState} from 'react';

type Props = {
    requests: UserFound[];
    onClose: () => void;
};

type Status = "accepted" | "rejected";

export default function FollowRequestsModal({ requests, onClose }: Props) {
    const [statuses, setStatuses] = useState<Record<number, Status>>({});
    const [acceptError, setAcceptError] = useState("");
    const [declineError, setDeclineError] = useState("");

    const handleAcceptRequest = async (userId: number) => {
        const response = await acceptFollowRequest(userId);
        if(response.success){
            setStatuses(prev => ({ ...prev, [userId]: "accepted" }));
        } else {
            setAcceptError("Error aceptando la solicitud");
        }
    }

    const handleDeclineRequest = async (userId: number) => {
        const response = await declineFollowRequest(userId);
        if(response.success){
            setStatuses(prev => ({ ...prev, [userId]: "rejected" }));
        } else {
            setDeclineError("Error rechazando la solicitud");
        }
    }

    return (
        <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/50"
            onClick={onClose}
        >
            <div
                className="bg-background border border-border rounded-lg w-full max-w-sm p-6 space-y-4 shadow-lg"
                onClick={(e) => e.stopPropagation()}
            >
                <div className="flex items-center justify-between">
                    <h2 className="font-semibold text-base">Solicitudes de seguimiento</h2>
                    <button
                        onClick={onClose}
                        className="text-muted-foreground hover:text-foreground text-xl leading-none"
                    >
                        ×
                    </button>
                </div>

                {requests.length === 0 ? (
                    <p className="text-sm text-muted-foreground text-center py-4">
                        No tienes solicitudes pendientes
                    </p>
                ) : (
                    <ul className="space-y-3 max-h-72 overflow-y-auto pr-1">
                        {requests.map((user) => (
                            <li key={user.id} className="flex items-center gap-3">
                                {user.avatarUrl ? (
                                    <img
                                        src={user.avatarUrl}
                                        alt={user.username}
                                        className="size-9 rounded-full object-cover shrink-0"
                                    />
                                ) : (
                                    <div className="size-9 rounded-full bg-primary/10 flex items-center justify-center text-sm font-bold text-primary shrink-0">
                                        {user.username[0].toUpperCase()}
                                    </div>
                                )}
                                <span className="text-sm font-medium flex-1">{user.username}</span>
                                {statuses[user.id] === "accepted" ? (
                                    <div className="size-8 rounded-full bg-green-500 flex items-center justify-center shrink-0">
                                        <svg className="size-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                                            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                                        </svg>
                                    </div>
                                ) : statuses[user.id] === "rejected" ? (
                                    <div className="size-8 rounded-full bg-red-500 flex items-center justify-center shrink-0">
                                        <svg className="size-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                                            <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                                        </svg>
                                    </div>
                                ) : (
                                    <div className="flex gap-2">
                                        <button className="text-xs px-3 py-1 rounded-md bg-primary text-primary-foreground hover:bg-primary/90"
                                            onClick={() => handleAcceptRequest(user.id)}
                                        >
                                            Aceptar
                                        </button>
                                        <button className="text-xs px-3 py-1 rounded-md border border-border hover:bg-muted"
                                            onClick={() => handleDeclineRequest(user.id)}
                                        >
                                            Rechazar
                                        </button>
                                    </div>
                                )}
                            </li>
                        ))}
                    </ul>
                )}
            </div>
        </div>
    );
}
