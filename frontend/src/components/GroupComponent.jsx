import { useState } from "react";

import CreateGroup from "./createGroup";
import GroupInfoPage from "./GroupInfo";



function GroupComponent({ onCreateGroup }) {

    const [isForward, setIsForwarded] = useState(false);
    const [selectedFriends, setSelectedFriends] = useState([]);
    const [selectedFriedData, setSelectedFriendData] = useState([]);

    return (
        <>
            {onCreateGroup && isForward ? (
                <GroupInfoPage onBack={setIsForwarded} selectedFriends={selectedFriends} selectedFriedData={selectedFriedData} />
            ) : onCreateGroup ? (
                <CreateGroup onCreateGroup={onCreateGroup} 
                onForward={setIsForwarded} selectedFriends={selectedFriends} 
                setSelectedFriends={setSelectedFriends} setSelectedFriendData={setSelectedFriendData}/>
            ) : null}
        </>
    )
}

export default GroupComponent;