import Post from "../../components/Post/Post";
export default function Postpage({info}) {
        const [posts, setPosts] = useState([]);
    
        const fetchData = async () => {
            const response = await fetch("https://jsonplaceholder.typicode.com/posts");
            const data = await response.json();
            setPosts(data);
        }
    
        useEffect(() => {
            fetchData();
        }, [])
  return (
    <div>
         <h2>Latest Posts</h2>
                {
                  posts.length === 0 ? (
                    <p>No posts yet.</p>
                  ) : (
                    posts.map(post => <Post key={post.id} info={post} />)
                  )
                }
    </div>
  )
}
