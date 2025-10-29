import { useParams } from "react-router-dom";

export default function Userdetails(){
    const params = useParams();
    return(
        <div>
            <h1>User Details: </h1>
            <p>User Id:{params.id}</p>
        </div>
           
        
    );
}