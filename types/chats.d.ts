type MessageStatus = 'failed' | 'sending' | 'success'

type Conversation = {
    id: string
    name: string
    lastMessage: string
    time: string
    unreadCount?: number
    avatarUrl: string
    lastMessageTime?: number
    lastMessageStatus?: 'sending' | 'success' | 'failed'
    isRead?: boolean
    otherUserId: string
    isLastMessageFromMe?: boolean
}

type UserInfo = {
    displayName: string
    photoURL: string
}

interface ConversationItemProps {
    conversation: Conversation
    onDelete?: (conversationId: string) => void
    isDeleting?: boolean
}

interface Message {
    id: string
    text: string
    senderId: string
    createdAt?: number
    status?: MessageStatus
    photoURL?: string
    displayName?: string
    is_read?: boolean
    isDeleted?: boolean
}

interface MessagesProps {
    messages: Message[]
    initialLoaded: boolean
    pressedMessageId: string | null
    setPressedMessageId: (id: string | null) => void
    deletingMessageId: string | null
    confirmDeleteMessage: (id: string) => void
    handleRetry: (id: string, text: string) => void
    user: any
    displayName: string
    photoURL: string
}

interface InputBarProps {
    message: string
    setMessage: (text: string) => void
    sending: boolean
    handleSend: () => void
}