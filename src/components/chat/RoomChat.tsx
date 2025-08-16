import { useRoomActions } from "@/hooks/useRoomActions";
import { Button } from "../ui/button";

interface Props {
  handleRoomIdChange: (id: string) => void;
}

const RoomChat = ({ handleRoomIdChange }: Props) => {
  const { rooms } = useRoomActions();
  return (
    <div>
      {rooms.map((room) => (
        <Button
          key={room.id}
          onClick={() => handleRoomIdChange(room.id)}
          variant={"outline"}
        >
          {room.id}
        </Button>
      ))}
    </div>
  );
};
export default RoomChat;
