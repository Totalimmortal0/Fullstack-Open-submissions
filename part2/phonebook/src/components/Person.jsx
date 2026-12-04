const Person = ({ name, phone, delFunc }) => {
    return (
        <>
            <p>Name: {name}<br/>Phone: {phone}</p>
            <button onClick={delFunc}>Delete</button>
        </>
    )
}

export default Person