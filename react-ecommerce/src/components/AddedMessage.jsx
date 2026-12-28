import "./AddedMessage.css"

export function AddedMessage ({showAdded}) {
    return(
        <div className={`added-to-cart ${showAdded? "visible": ""}`}>
            <img src="images/icons/checkmark.png" />
            Added
        </div>
    )
}