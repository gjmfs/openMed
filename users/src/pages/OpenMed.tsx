import axios from "axios";
import React, { useState, useEffect, KeyboardEvent, useRef } from "react";
import { AiOutlineUser } from "react-icons/ai";
import { IoMdSend } from "react-icons/io";
import { useNavigate } from "react-router-dom";
import DOMPurify from "dompurify";

export const OpenMed = (api: OpenMedProps) => {
  const navigate = useNavigate();
  const [userMsg, setUserMsg] = useState("");
  const [userClass, setUserClass] = useState("user-chat-oneline");

  const [chat, setChat] = useState([
    {
      id: 1,
      profile: <AiOutlineUser />,
      msg: "Hi there how can i help you",
    },
  ]);
  useEffect(() => {
    const userData = JSON.parse(localStorage.getItem("userData") || "");
    if (!userData) {
      navigate("/");
    }
  }, []);

  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = "auto";
      textareaRef.current.style.height =
        textareaRef.current.scrollHeight + "px";
    }
  }, [userMsg]);
  const userData = JSON.parse(localStorage.getItem("userData") || "");
  const userProfile = (
    <img className="user-profile" src={userData.profile} alt="user-profile" />
  );

  const msg = chat.map((chatItem, index) => {
    const formattedMsg =
      chatItem.id === 1
        ? chatItem.msg
            .replace(/##\s(.*?):/g, "<h3>$1:</h3>")
            .replace(/\*\*(.*?)\*\*/g, "<strong>$1</strong>")
            .replace(/\n/g, "<br />")
        : chatItem.msg;

    return (
      <div key={index} className={chatItem.id === 1 ? "ai-chat" : "user-chat"}>
        {chatItem.profile}
        {chatItem.id === 1 ? (
          <p
            dangerouslySetInnerHTML={{
              __html: DOMPurify.sanitize(formattedMsg),
            }}
          />
        ) : (
          <p
            onClick={() => {
              userClass === "user-chat-oneline"
                ? "user-chat"
                : "user-chat-oneline";
              setUserClass("user-chat-oneline");
            }}
            className={userClass}
          >
            {formattedMsg}
          </p>
        )}
      </div>
    );
  });

  const handleSubmit = async (event: any) => {
    event.preventDefault();
    const userReq = userMsg;
    setUserMsg("");
    if (userMsg.length > 0) {
      chat.push({
        id: 2,
        msg: userMsg,
        profile: userProfile,
      });
    }
    try {
      if (userMsg.length > 0) {
        await axios
          .post(`${api.api}openmed/chat`, {
            content: userReq,
            id: userData.uid,
          })
          .then((data) => {
            const response = data.data;
            setChat((prevChat) => [
              ...prevChat,
              { id: 1, msg: response, profile: <AiOutlineUser /> },
            ]);
          });
      } else {
        alert("empty messages not allowted");
      }
    } catch (err) {
      console.error("Error generating text:", err);
    }
  };
  const formRef = useRef<HTMLFormElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const handleKeyDown = (event: KeyboardEvent<HTMLTextAreaElement>) => {
    if (event.key === "Enter" && !event.shiftKey) {
      handleSubmit(event);
      event.preventDefault();

      if (formRef.current) {
        formRef.current.dispatchEvent(
          new Event("submit", { cancelable: true, bubbles: true })
        );
      }
    }
  };

  return (
    <div className="OpenMed">
      <div className="msg">{msg}</div>
      <form onSubmit={handleSubmit}>
        {" "}
        <textarea
          className="chat-textarea"
          id="inputField"
          ref={textareaRef}
          rows={1}
          aria-rowcount={2}
          cols={50}
          placeholder="Ask OpenMed"
          value={userMsg}
          onKeyDown={handleKeyDown}
          onChange={(e) => setUserMsg(e.target.value)}
        ></textarea>
        <button type="submit" className="send">
          <IoMdSend />
        </button>
      </form>
    </div>
  );
};

interface OpenMedProps {
  children?: React.ReactNode;
  api?: string;
}
