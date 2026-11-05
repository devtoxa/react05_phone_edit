import { useState } from "react"

function Item({ contact, onDelete, onEdit }) {
    const [form, setForm] = useState({ name: contact.name, phone: contact.phone, id: contact.id })
    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value })
    }
    const [edit, setEdit] = useState(false)
    const handleSubmit = (e) => {
        e.preventDefault();
        console.log(form);
        onEdit({
            id: contact.id,
            name: form.name,
            phone: form.phone
        })
        setEdit(false)
    }
    const handleCancel = () => {
        setForm({ name: contact.name, phone: contact.phone, id: contact.id });
        setEdit(false);
    }
    if (edit) {
        return (
            <li>
                <form>
                    <span>{form.id} </span>
                    <input value={form.name} name="name" onChange={handleChange}></input>
                    <input value={form.phone} name="phone" onChange={handleChange}></input>
                    <button onClick={handleCancel}>취소</button>
                    <button onClick={handleSubmit}>수정완료</button>
                </form>
            </li>
        )
    } else {
        return (
            <li>
                <div>{contact.name}</div>
                <div>{contact.phone}</div>
                <button onClick={() => { onDelete(contact.id) }}>삭제</button>
                <button onClick={() => { setEdit(!edit) }}>수정</button>

            </li>
        )
    }
}
export default Item;