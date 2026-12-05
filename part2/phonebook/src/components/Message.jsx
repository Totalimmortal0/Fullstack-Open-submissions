const Message = ({ message, status }) => {
    if (message === null) {
        return null
    }

    let messageStyle = {
            backgroundColor: "",
            fontSize: "20px",
            borderStyle: "solid",
            borderRadius: "8px",
            borderWidth: "2px",
            padding: "10px",
            margin: "10px",
        }
        
    if (status === "success") {
        messageStyle.backgroundColor = "teal"
    } else if (status === "fail") {
        messageStyle.backgroundColor = "#cc3535"
    }

    return (
        <div style={messageStyle}>
            {message}
        </div>
    )
}

export default Message