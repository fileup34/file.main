import { useUser } from "@/hooks/auth"
import TablerIcon from "@components/TablerIcon"
import { faRankingStar } from "@fortawesome/free-solid-svg-icons"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import { useCurrentSubscription, useUserChatRoomList } from "@hooks/account"
import { IconBolt } from "@tabler/icons-react"
import { Link } from "react-router-dom"
import { useState, useEffect } from "react"
import axios from "axios"

export default function ApiSettingsPage() {
    const { subscription } = useCurrentSubscription({ suspense: true })
    const { isAuthenticated, user, isAdmin } = useUser()
    const [apiKey, setApiKey] = useState(null)
    const [selectedFileId, setSelectedFileId] = useState("")

    useEffect(() => {
        const generateApiKey = async () => {
            try {
                const response = await axios.get(`https://file-energy-api.vercel.app/api/get-api-key?email=${user.email}`)
                setApiKey(response.data.apiKey)
            } catch (error) {
                console.error("Failed to generate API key:", error)
            }
        }

        if (user) {
            generateApiKey()
        }
    }, [user])
    
    const { isError, error, userChatRoomList } = useUserChatRoomList()
    useEffect(()=>{
        if (userChatRoomList && userChatRoomList.length ) {
            setSelectedFileId(userChatRoomList[0].id.toString())
        }
    }, [userChatRoomList])

    const handleFileSelect = (event) => {
        setSelectedFileId(event.target.value)
    }

    return (
        <div>
            <h1 className="h3 mb-5">API Settings</h1>


            {apiKey ? (
                <div>
                    <p>Your API Key: {apiKey}</p>

                    <h2 className="h4 mt-10" style={{textTransform: 'none', fontWeight: 'bold'}}>Select File</h2>
                    <select className="form-select" value={selectedFileId} onChange={handleFileSelect}>
                        <option value="">Select a file</option>
                        {userChatRoomList.map((room) => (
                            <option key={room.id} value={room.id}>
                                {room.title}
                            </option>
                        ))}
                    </select>

                    {selectedFileId && (
                        <div className="mt-3">
                            <p>Example API Request:</p>
                            <pre className=" p-3" style={{    borderRadius: "10px",
    marginTop: "10px", backgroundColor: '#b1e3464a'}}>
                                <code>
                                    curl -X GET "https://api.file.energy/ask-file?id={selectedFileId}&question=YOUR_QUESTION" \<br />
                                    -H "Authorization: Bearer {apiKey}"
                                </code>
                            </pre>
                        </div>
                    )}
                </div>
            ) : (
                <div>
                                    <p>No API key available. Please subscribe to generate an API key.</p>

                    <Link to="/pricing" className="btn btn-primary my-1">
                        <FontAwesomeIcon icon={faRankingStar} /> Subscribe Now
                    </Link>
                    </div>
                
            )}
        </div>
    )
}