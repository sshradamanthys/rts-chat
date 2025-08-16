import FormMessageChat from "@/components/chat/FormMessageChat";
import MessageChat from "@/components/chat/MessageChat";
import RoomChat from "@/components/chat/RoomChat";
import { Suspense, useState } from "react";

export const ChatPage = () => {
  const [roomId, setRoomId] = useState("");

  const handleRoomIdChange = (id: string) => {
    setRoomId(id);
  };
  return (
    <div className="grid grid-cols-1 md:grid-cols-2">
      <section>
        <Suspense fallback={<div>Loading...</div>}>
          <RoomChat handleRoomIdChange={handleRoomIdChange} />
        </Suspense>
      </section>
      <section>
        {roomId ? (
          <Suspense fallback={<div>Loading...</div>}>
            <FormMessageChat roomId={roomId} />
            <MessageChat roomId={roomId} />
          </Suspense>
        ) : (
          <div className="text-center">Select a room</div>
        )}
      </section>
    </div>
  );
};
