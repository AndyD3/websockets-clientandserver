import { useCallback, useEffect, useState, type SetStateAction } from "react"
import useWebSocket, { ReadyState } from "react-use-websocket"
import { MessageDisplay } from "./MessageDisplay";
import type { Message } from "./types";

const App = () => {

  const [messages, setMessages] = useState([]);

  const [user, setUser] = useState("");
  const [text, setText] = useState("");

  const WS_URL = "ws://localhost:8080"
  const { sendJsonMessage, lastJsonMessage, lastMessage, readyState,  } = useWebSocket(
    WS_URL,
    {
      share: false,
      shouldReconnect: () => true,
    },
  )

  const connectionStatus = {
    [ReadyState.CONNECTING]: 'Connecting',
    [ReadyState.OPEN]: 'Open',
    [ReadyState.CLOSING]: 'Closing',
    [ReadyState.CLOSED]: 'Closed',
    [ReadyState.UNINSTANTIATED]: 'Uninstantiated',
  }[readyState];

  const handleClickSendMessage = useCallback(() => 
    sendJsonMessage({user: user, text}), 
  [text, sendJsonMessage, user]);

  const handleMessageChange = (event: { target: { value: SetStateAction<string>; }; }) => {
    setText(event.target.value);
  };

  const handleNameChange = (event: { target: { value: SetStateAction<string>; }; }) => {
    setUser(event.target.value);
  };

  // Run when a new WebSocket message is received (lastJsonMessage)
  useEffect(() => {
    console.log("Got a new lastJsonMessage:",lastJsonMessage)
    if(lastJsonMessage!=null)
      setMessages( messages => [...messages, lastJsonMessage]);
  }, [lastJsonMessage, lastMessage])

  //good for plain old text
  // const handleClickSendMessage = useCallback(() => sendMessage(message), [message, sendMessage]);
  useEffect(() => {
    console.log("Got a new lastMessage:",lastMessage)
    //setMessages( messages => [...messages, lastMessage?.data]);
  }, [lastMessage])

  return (
    <div data-testid="container" className="container">
      <h1>Worlds second best chat app</h1>

      <div>
        connection status: {connectionStatus}
      </div>

      <br/>
      
      <div>
        Name:<input type="text" value={user} onChange={handleNameChange} />   
      </div>
      
      <MessageDisplay messages={messages} user={user} />

      <input type="text" value={text} onChange={handleMessageChange} />   
      <button className="cta" onClick={handleClickSendMessage} disabled={readyState !== ReadyState.OPEN || text==""}>
        Send
      </button>
      
    </div>
  );
}

export default App;