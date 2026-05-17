import {useChatStore} from '../store/useChatstore.js'
import ChatPage from './ChatPage.jsx'
import EmptyScreen from './EmptyScreen.jsx'

const CenterPannel = () => {
    const {  selectedUser   } = useChatStore()

    return (
       <div className="h-full w-full flex flex-col overflow-hidden">
            {
                selectedUser ? <ChatPage/> : <EmptyScreen />
            }
       </div>
    )
}

export default CenterPannel
