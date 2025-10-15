import React, { useState, useEffect } from "react";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import { getDoc, doc, orderBy, getDocs, collection  } from "firebase/firestore";
import dbFirestore from "../component/auth/auth";
import moment from "moment";
import { ref, onValue, query, getDatabase } from "firebase/database";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useAuth } from '../component/context/context';
import { onAuthStateChanged, getAuth,   } from "firebase/auth";
import { useNavigate } from 'react-router-dom';



function Content() {
  const [startDate, setStartDate] = useState(new Date());
  const [day, setDay] = useState([]);
  const [month, setMonth] = useState([]);



  const [year, setYear] = useState([]);
  const [dayIncome, setDayIncome] = useState(0);
  const [monthIncome, setMonthIncome] = useState(0);
  const [yearIncome, setYearIncome] = useState(0);
  const [branchNumber, setBranchNumber] = useState(0);
  const [branchList, setBranchList] = useState([]);
  const [name, setName] = useState("");
  const [title, setBranchTitle] = useState("");
  const [cup, setBranchCup] = useState("");
  const [service, setService] = useState("");
  const [worker, setWorker] = useState(false);
  const [powderSettings, setPowderSettings] = useState(false);
  const [oldData, setOldData] = useState({
    month: 0,
    yearAmount: 0,
    year: 0,
    monthAmount: 0,
  });
  const [loading, setLoading] = useState(false);
  const [collections, setCollections] = useState([]);
  const totalIncome =[];

    const [user, setUser] = useState(null);
    const [error, setError] = useState(null);
    const [isAuthenticated, setIsAuthenticated] = useState(false);
    const auth = getAuth();
    const { logout } = useAuth();
    const navigate = useNavigate();

  const db = getDatabase();
  const maxCapacity = 1000;
  const maxWaterCapacity = 18900;

  useEffect(() => {
    const fetchCollections = async () => {
      try {
        // Get all top-level collections (you must know the names, or manually keep track of them)
        const collectionNames = ["users", "products", "orders"]; // Example collections
        const collectionsData = [];

        // Loop over collection names to get documents from each collection
        for (const colName of collectionNames) {
          const colRef = collection(db, colName);
          const colSnapshot = await getDocs(colRef);
          const colDocs = colSnapshot.docs.map(doc => doc.data()); // Collect document data

          collectionsData.push({ name: colName, docs: colDocs });
        }

        setCollections(collectionsData);
      } catch (error) {
        console.error("Error fetching collections:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchCollections();
  }, []);

   useEffect(() => {
  setLoading(true);

  const unsubscribe = onAuthStateChanged(auth, (user) => {
    if (user) {
      setIsAuthenticated(true);
      if (user.uid === "dpnQPGXw8udz0rwA8lUIFQ83mYp1") {
        setUser("UDLUzchfSsVAAcl5ERXeaSmDy2o1");
      } else {
        setUser(user.uid);
      }

      const fetchData = async () => {
        setLoading(true);
        try {
          const branch = 1;
          await getOldData();
          await getFirestoreData(branch);

          if (user.uid === "dpnQPGXw8udz0rwA8lUIFQ83mYp1") {
            await chooseBranch("UDLUzchfSsVAAcl5ERXeaSmDy2o1");
            setWorker(true);
          } else {
            await chooseBranch(user.uid);
          }

          const refName = query(ref(db, `data/${user.uid}/name`));
          onValue(refName, (snapshot) => {
            const data = snapshot.val();
            setName(data || "");
          });

          setLoading(false);
        } catch (error) {
          console.error("Error fetching data:", error);
          setLoading(false);
        }
      };

      fetchData();
    } else {
      setIsAuthenticated(false);
      setUser(null);
      navigate("/login");
    }
  });

  setLoading(false);

  return () => unsubscribe();
}, []);




  const getOldData = async () => {
    try {
      const docRef = doc(dbFirestore, user, "oldData");
      const docSnap = await getDoc(docRef);
      if (docSnap.exists()) {
        setOldData(docSnap.data());
      } else {
        setOldData({ month: 0, yearAmount: 0, year: 0, monthAmount: 0 });
      }
    } catch (error) {
      console.error("Error fetching old data:", error);
    }
  };

  const chooseBranch = async (user) => {
    try {
      const newList = [];
      const docRef = doc(dbFirestore, "settings", user);
      const docSnap = await getDoc(docRef, orderBy("branchNumber"));
      const branchValue = docSnap.data()?.branchNumber || 0;
      for (let i = 0; i < branchValue; i++) {
        newList.push(i + 1);
      }

      setBranchList(newList);
      const statusSettings = docSnap.data()?.powderSettings
      setPowderSettings(statusSettings);

      

    } catch (error) {
      console.error("Error choosing branch:", error);
    }
  };


  const getFirestoreData = async (value) => {
    setLoading(true);
    try {
      setBranchNumber(value);
      await AsyncStorage.setItem("branchNumber", value);

      const settingsRef = doc(dbFirestore, `${user}${value}`, "settings");
      const settingsSnap = await getDoc(settingsRef);

      if (settingsSnap.exists()) {
        const settingsData = settingsSnap.data();
        setBranchTitle(settingsData.branchName);
        setBranchCup(settingsData.cup);
        setService(settingsData.service);
        

        await AsyncStorage.setItem("branchTitle", settingsData.branchName);

        const nowDay = moment(startDate).format("YYYY-MM-DD");
        const nowMonth = moment(startDate).format("YYYY-MM");
        const nowYear = moment(startDate).format("YYYY");

        const salesRef = doc(dbFirestore, `${user}${value}`, "sales");
        const salesSnap = await getDoc(salesRef);

        if (salesSnap.exists()) {
          const salesData = salesSnap.data();
          const dayList = [];
          const monthList = [];
          const yearList = [];

          Object.keys(salesData).forEach((key) => {
            const sale = salesData[key];
            if (sale.date && sale.date.toDate) {
              const date = moment(sale.date.toDate());
              const formattedDay = date.format("YYYY-MM-DD");
              const formattedMonth = date.format("YYYY-MM");
              const formattedYear = date.format("YYYY");

              if (nowDay === formattedDay) dayList.unshift({ key, ...sale });
              if (nowMonth === formattedMonth) monthList.push({ key, ...sale });
              if (nowYear === formattedYear) yearList.push({ key, ...sale });
            }
          });

          dayList.sort((a, b) => a.date - b.date);
          setDay(dayList);
          setMonth(monthList);
          setYear(yearList);

          setDayIncome(dayList.reduce((acc, curr) => acc + parseInt(curr.price), 0));
          setMonthIncome(monthList.reduce((acc, curr) => acc + parseInt(curr.price), 0));
          setYearIncome(yearList.reduce((acc, curr) => acc + parseInt(curr.price), 0));
        } else {
          console.log("No sales data found.");
        }
      } else {
        console.log("No settings data found.");
      }
    } catch (error) {
      console.error("Error fetching Firestore data:", error);
    }
    setLoading(false);
  };


  const calculateTotalDayIncome = async () => {
    let totalIncome = 0;
  
    console.log("Бүх салбарын нийт өдрийн орлого: ", branchList.length);
  };
  





  // Add the following CSS-in-JS styles or add them to your CSS/SCSS file
const styles = {
  loadingContainer: {
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center',
    alignItems: 'center',
    height: '100vh',
  },
  spinner: {
    border: '8px solid #f3f3f3', /* Light grey */
    borderTop: '8px solid #3498db', /* Blue */
    borderRadius: '50%',
    width: '50px',
    height: '50px',
    animation: 'spin 1s linear infinite',
  },
  loadingText: {
    marginTop: '20px',
    fontSize: '24px',
    color: '#333',
  },
};

// Add the CSS animation globally or in your style tag
// You can also put this in your CSS file:
const stylesSheet = document.styleSheets[0];
stylesSheet.insertRule(`
  @keyframes spin {
    0% { transform: rotate(0deg); }
    100% { transform: rotate(360deg); }
  }
`, stylesSheet.cssRules.length);

if (loading) {
  return (
    <div style={styles.loadingContainer}>
      <div style={styles.spinner}></div>
      <h1 style={styles.loadingText}>Уншиж байна...</h1>
    </div>
  );
}
  return (
    <div className="content-wrapper">
      <div className="content-header">
        <div className="container-fluid">
          <div className="row mb-2">
            <div className="col-sm-12 d-flex justify-content-center">
              <h1 className="mt-4 mb-4">{title}</h1>
            </div>
                {branchList.map((num) => (
                  <button
                    onClick={() =>{
                      getFirestoreData(num)
                    }}
                    className="btn btn-primary m-1"
                    key={num}
                  >
                    Branch {num}
                  </button>
                ))}
              </div>
        </div>
      </div>

      {worker? <>{branchNumber == 10 && (<> <section className="content">
          <div className="container-fluid">
            <div className="row">
              <DatePicker
                className="mb-4 form-control"
                dateFormat="yyyy/MM/dd"
                selected={startDate}
                onChange={(date) => setStartDate(date)}
              />
            </div>
            <div className="row">
              <Card
                title="Өдрийн захиалгын тоо"
                count={day.length}
                income={dayIncome}
                color="bg-info"
                icon="ion ion-cash"
              />
              <Card
                title="Сарын захиалгын тоо"
                count={month.length + oldData.month}
                income={monthIncome + oldData.monthAmount}
                color="bg-warning"
                icon="ion ion-calendar"
              />
              <Card
                title="Нийт захиалгын тоо"
                count={year.length + oldData.year}
                income={yearIncome + oldData.yearAmount}
                color="bg-danger"
                icon="ion ion-pie-graph"
              />
            </div>
          </div>
        </section></>)}</>:  <section className="content">
          <div className="container-fluid">
            <div className="row">
              <DatePicker
                className="mb-4 form-control"
                dateFormat="yyyy/MM/dd"
                selected={startDate}
                onChange={(date) => setStartDate(date)}
              />
            </div>
            <div className="row">
              <Card
                title="Өдрийн захиалгын тоо"
                count={day.length}
                income={dayIncome}
                color="bg-info"
                icon="ion ion-cash"
              />
              <Card
                title="Сарын захиалгын тоо"
                count={month.length + oldData.month}
                income={monthIncome + oldData.monthAmount}
                color="bg-warning"
                icon="ion ion-calendar"
              />
              <Card
                title="Нийт захиалгын тоо"
                count={year.length + oldData.year}
                income={yearIncome + oldData.yearAmount}
                color="bg-danger"
                icon="ion ion-pie-graph"
              />
            </div>
          </div>
        </section>}



      <section className="content">
        <div className="container-fluid">
          <div className="row">
            <div className="col-12">
              <div className="card">
                <div className="row">
                  <div className="col-6">
                    <div className="card-header">
                      <h3 className="card-title">Үлдэгдэл аяга: {cup}ш</h3>
                    </div>

                  </div>
                  <div className="col-6">
                    <div className="card-header">
                      <h3 className="card-title">Огноо: {service}</h3>
                    </div>
                  </div>
                </div>

                <div className="card-body col-12">
                  <table className="table table-sm">
                    <thead>
                      <tr style={{ textAlign: "center" }} className="bg-danger">
                        <th>№</th>
                        <th>Нэр</th>
                        <th>Огноо</th>
                        <th>Цаг</th>
                        <th>Үнэ</th>
                        <th>Төрөл</th>
                      </tr>
                    </thead>
                    <tbody style={{ textAlign: "center" }}>
                      {day.length > 0 ? (
                        day.map((item, index) => (
                          <tr key={index}>
                            <td>{index + 1}</td>
                            <td>{item.title}</td>
                            <td>{moment(item.date.toDate()).format("YYYY-MM-DD")}</td>
                            <td>{moment(item.date.toDate()).format("HH:mm")}</td>
                            <td>{item.price}</td>
                            <td>{item.type}</td>
                          </tr>
                        ))
                      ) : (
                        <tr>
                          <td colSpan={6}>Одоогоор захиалга хийгдээгүй байна.</td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </div>
        </div>

      </section>
    </div>
  );
}

// Card Component for modularity
const Card = ({ title, count, income, color, icon }) => (
  <div className="col-lg-4 col-4">
    <div className={`small-box ${color}`}>
      <div className="inner">
        <h3>{count}</h3>
        <p>{title}</p>
        <h5>Орлого: {income}₮</h5>
      </div>
      <div className="icon">
        <i className={icon} />
      </div>
    </div>
  </div>
);

export default Content;
