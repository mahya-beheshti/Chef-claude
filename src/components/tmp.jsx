import React from "react"

export default function Temp() {
    const [unreadMessages, setUnreadMessages] = React.useState(['a , l' , 'j'])
    
    /**
     * Challenge:
     * Only display the <h1> below if there are unread messages
     */
    
    return (
        <div>
            {unreadMessages.length > 0 && <h1>You have {unreadMessages.length} unread messages!</h1>}
            {!unreadMessages.length && <h1>You have no unread messages!</h1>}
        </div>
    )
}
