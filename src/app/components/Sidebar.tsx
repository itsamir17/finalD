import { Plus , Trash2 } from 'lucide-react';

interface Message {
  id: string;
  text: string;
  role: "user" | "assistant";
}

interface Conversation {
  id: string;
  title: string;
  messages: Message[];
  createdAt: Date;
}

interface SidebarProps {
  conversations: Conversation[];
  activeId: string | null;
  onNewChat: () => void;
  onSelect: (id: string) => void;
  onDelete: (id: string) => void;
}

export function Sidebar({
  conversations,
  activeId,
  onNewChat,
  onSelect,
  onDelete,
}: SidebarProps) {
  // Group conversations by date
  const groupByDate = () => {
    const now = new Date();

    const yesterday: Conversation[] = [];
    const lastWeek: Conversation[] = [];
    const lastMonth: Conversation[] = [];

    conversations.forEach((conv) => {
      const diff =
        (now.getTime() - new Date(conv.createdAt).getTime()) / 86400000;

      if (diff < 1) {
        yesterday.push(conv);
      } else if (diff < 7) {
        lastWeek.push(conv);
      } else {
        lastMonth.push(conv);
      }
    });

    return [
      { label: "Yesterday", data: yesterday },
      { label: "Last Week", data: lastWeek },
      { label: "Last Month", data: lastMonth },
    ];
  };

  return (
    <div className="w-64 bg-[#E8E4DB] border-r border-[#d4cfc4] flex flex-col">
      {/* App Name */}
      <div className="p-6 border-b border-[#d4cfc4]">
        <h1 className="text-[#5a6b4a] tracking-wide font-semibold">
          PFA CHATBOT
        </h1>
      </div>

      {/* New Chat Button */}
      <div className="p-4">
        <button
          onClick={onNewChat}
          className="w-full bg-[#7a8b6a] hover:bg-[#6a7b5a] text-white rounded-xl py-3 px-4 flex items-center justify-center gap-2 transition-colors shadow-sm"
        >
          <Plus className="w-5 h-5" />
          <span>New Chat</span>
        </button>
      </div>

      {/* Chat History */}
      <div className="flex-1 overflow-y-auto px-4 pb-4">
        {groupByDate().map(
          (group) =>
            group.data.length > 0 && (
              <div key={group.label} className="mt-4">
                <p className="text-xs text-[#8a9b7a] uppercase mb-2">
                  {group.label}
                </p>

                <div className="space-y-1">
                  {group.data.map((chat) => (
                    <div
                      key={chat.id}
                      onClick={() => onSelect(chat.id)}
                      className={`group flex items-center justify-between px-3 py-2 rounded-lg cursor-pointer transition
                        ${
                          chat.id === activeId
                            ? "bg-[#d4cfc4]"
                            : "hover:bg-[#e1ddd3]"
                        }`}
                    >
                      <span className="text-sm text-[#5a6b4a] truncate">
                        {chat.title || "New Chat"}
                      </span>

                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          onDelete(chat.id);
                        }}
                        className="opacity-0 group-hover:opacity-100 text-[#8a9b7a] hover:text-red-500 transition"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )
        )}

        {conversations.length === 0 && (
          <p className="text-sm text-[#8a9b7a] opacity-60 mt-6 text-center">
            No conversations yet
          </p>
        )}
      </div>
    </div>
  );
}