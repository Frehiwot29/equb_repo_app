import  { useState, useEffect } from "react";
import axios from "axios";
import { Link } from "react-router-dom";

function ListOfMember() {
  const [user, setUser] = useState([]);

  useEffect(() => {
    loadEditEkubMembers();
  }, []);

  const loadEditEkubMembers = async () => {
    const result = await axios.get(`http://localhost:8080/ekubuser`);
    setUser(result.data);
  };

  const checkEkubMembers = async (id) => {
    let result = await axios.delete(`http://localhost:8080/ekubuser/${id}`);
    console.log(result.data);
    loadEditEkubMembers();
  };

  return (
    <div>
      <div className="container">
        <h2> ዕቁብ አባላት </h2>
        <div className="py-4">
          <table className="table border shadow">
            <thead >
              <tr>
                <th scope="col">RollNumber</th>
                <th scope="col">fullName</th>
                <th scope="col">monthlyPay</th>
                <th scope="col">Action</th>
              </tr>
            </thead>
            <tbody>
              {user.map((member, index) => (
                <tr>
                  <th scope="row" key={index}>
                    {index + 1}
                  </th>
                  <td>{member.fullName}</td>
                  <td>{member.monthlyPay}</td>
                  <td>
                    <button
                      className="btn btn-primary mx-2"
                      onClick={() => checkEkubMembers(member.id)}
                    >
                      Check
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          <Link className="btn btn-primary mx-2" to={`/`}>
            Back To Home
          </Link>
        </div>
      </div>
    </div>
  );
}
export default ListOfMember;
