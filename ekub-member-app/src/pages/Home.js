import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";

export default function Home() {
  const [ekubUsers, setEkubUsers] = useState([]);

  useEffect(() => {
    loadEkubMembers();
  }, []);

  const loadEkubMembers = async () => {
    const result = await axios.get("http://localhost:8080/ekubuser");
    console.log(result.data)
    setEkubUsers(result.data);
  };

  const deleteEkubMembers = async (id) => {
    let result = await axios.delete(`http://localhost:8080/ekubuser/${id}`);
    console.log(result.data)
    loadEkubMembers();
  };
  console.log(ekubUsers.data)
  return (
    <div className="container">
      {/* <strong><h2>01-ዕቁብ-አባላት</h2></strong> */}
      <div className="py-4">
        <table className="table border shadow">
          <thead>
            <tr>
              <th scope="col"><strong>RollNumber</strong></th>
              <th scope="col"><strong>FullName</strong></th>
              <th scope="col"><strong>MonthlyPay</strong></th>
              <th scope="col"><strong>Action</strong></th>
            </tr>
          </thead>
          <tbody>
            {ekubUsers.map((member, index) => (
              <tr key={index} >
                <th scope="row">
                  {index + 1}
                </th>
                <td>{member.fullName}</td>

                <td>{member.monthlyPay}</td>
                <td>
                  <Link
                    className="btn btn-primary mx-2"
                    to={`/viewuser/${member.id}`}
                  >
                    View
                  </Link>
                  <Link
                    className="btn btn-outline-primary mx-2"
                    to={`/editekubmember/${member.id}`}
                  >
                    Edit
                  </Link>
                  <button
                    className="btn btn-danger mx-2"
                    onClick={() => deleteEkubMembers(member.id)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
