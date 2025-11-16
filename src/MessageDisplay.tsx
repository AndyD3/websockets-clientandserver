import './index.css'
import type { Message } from './types'

type Props = {
    messages: Message[];
    user: string;
}
  
export const MessageDisplay = ({ messages, user }: Props) => {

console.log("messages",messages);

return (
    // <div style={{ height: '200px', overflow: 'scroll' }}>
    <div className="messages">
    {
    messages.map((message) => 
        <>
        {
            message.user==user && 
            <div className='currentusermessage'>{message?.text}</div>
        }
        {
            message.user=="server"  
                && 
            <div className='servermessage'>server: {message?.text}</div>
        }

        {
            (message.user!=user && message.user!="server" ) && 
            <div className='otherusermessage'>{message.user}: {message?.text}</div>
        }

        </>)
    }
    </div>
)
}
