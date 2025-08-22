import { useParams } from "react-router-dom";

export default function UserDetail() {
  const { id } = useParams(); // get user id from URL
  return <h2 className="text-xl p-4">User Profile for ID: {id}</h2>;
}
