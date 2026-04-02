import React, { use, useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { createSocektConnection } from "../utils/socket";
import { useSelector } from "react-redux";

const Chat = () => {
  const { targetUserId } = useParams();
  const [message, setMessage] = useState([]);
  const [newMessage, setNewMessage] = useState("");

  const user = useSelector((store) => store.user);
  const userId = user?._id;

  useEffect(() => {
    if (!userId) return;
    const socket = createSocektConnection();

    socket.emit("joinChat", {
      firstName: user.firstName,
      userId,
      targetUserId,
    });

    socket.on("messageRecieved", ({ firstName, text }) => {
      console.log(firstName + " : " + text);

      setMessage((messages) => [...messages, { firstName, text }]);
    });

    return () => {
      socket.disconnect();
    };
  }, [userId, targetUserId]);

  const sendMessage = () => {
    const socket = createSocektConnection();
    socket.emit("sendMessage", {
      firstName: user.firstName,
      userId,
      targetUserId,
      text: newMessage,
    });
  };

  return (
    <div className="flex">
      <div className="hidden md:block lg:block w-[40%]  h-screen bg-amber-500">
        Test
      </div>
      <div className="w-[60%] h-screen overflow-scroll p-5">
        {message.map((msg, index) => {
          return (
            <div key={index} className="chat chat-start">
              <div className="chat-header">
                {msg.firstName}
                
              </div>
              <div className="chat-bubble">{msg.text}</div>
              <div className="chat-footer opacity-50">Seen</div>
            </div>
          );
        })}

        <div className="absolute flex bottom-18 w-full md:w-[60%]   lg:w-[60%]">
          <input
            type="text"
            className=" p-2 bg-slate-600 w-full "
            value={newMessage}
            onChange={(e) => {
              setNewMessage(e.target.value);
            }}
          ></input>
          <button
            className=" bg-green-400 hover:bg-green-600 px-5 p-2"
            onClick={sendMessage}
          >
            Send
          </button>
        </div>
      </div>
    </div>
  );
};

export default Chat;
