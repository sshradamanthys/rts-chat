import { useMessagesActions } from "@/hooks/useMessagesActions";

interface Props {
  roomId: string;
}
const MessageChat = ({ roomId }: Props) => {
  const { messages } = useMessagesActions(roomId);

  console.log(messages);
  return (
    <div>
      <pre>{JSON.stringify(messages, null, 2)}</pre>
    </div>
  );
};
export default MessageChat;
