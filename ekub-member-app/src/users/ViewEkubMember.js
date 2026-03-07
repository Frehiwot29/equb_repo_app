import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import axios from "axios";


export default function ViewEkubMember() {
  const { id } = useParams();
  const [ekubUser, setEkubUser] = useState({
    fullName: "",
    monthlyPay: "",
  });

  useEffect(() => {
    loadEditEkubMembers();
  }, []);


  const loadEditEkubMembers = async () => {
    const result = await axios.get(`http://localhost:8080/ekubuser/${id}`);
    setEkubUser(result.data);
  };

  return (
    <div className="container">
      <div className="row">
        <div className="col-md-6 offset-md-3 border rounded p-4 mt-2 shadow">
          <h2 className="text-center m-4">View Ekub Member Details</h2>
          <div className="card">
            <div className="card-header">
              Details of user id: {ekubUser.id}
              <ul className="list-group list-group-flush">
                <li className="list-group-item">
                  <b>FullName: </b>
                  {ekubUser.fullName}
                </li>
                <li className="list-group-item">
                  <b>MonthlyPay: </b>
                  {ekubUser.monthlyPay}
                </li>
              </ul>
            </div>
          </div>
          <Link className="btn btn-primary my-2" to={"/"}>
            Back To Home
          </Link>
        </div>
      </div>
    </div>
  );
}
