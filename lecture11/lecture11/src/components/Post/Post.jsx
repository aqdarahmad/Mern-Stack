import './post.css'

export default function Post({ info }) {
    return (
        <div className='post'>
            <div className="id">{info.id}</div>
            <div className="title">{info.title}</div>
            <div className="body">{info.body}</div>
            <div className="userId">{info.userId}</div>
        </div>
    )
}