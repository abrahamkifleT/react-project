import { useState } from "react"
import Modal from "./modal"


export default function ModalTest() {
    const [showModelPopup, setShowModelPopup] = useState(false)

    function handleToggleModalPopup() {
        setShowModelPopup(!showModelPopup)
    }

    function onClose() {
        setShowModelPopup(false)
        console.log(showModelPopup)
    }

    return <div>
        <button onClick={handleToggleModalPopup}>Open Modal Popup</button>
        {
            showModelPopup && <Modal
                id={'custom-id'}
                header={<h1>Customized Header</h1>}
                footer={<h1>Customized Footer</h1>}
                onClose={onClose} body={<div>Customized body</div>} />
        }
    </div>
}