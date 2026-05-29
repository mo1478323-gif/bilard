// import { useState, useEffect } from "react";
// import "./App.css";

// type Table = {
//   id: number;
//   active: boolean;
//   startTime: number | null;
// };

// type Receipt = {
//   table: number;
//   time: string;
//   money: number;
// } | null;

// const pricePerHour = 60000;

// const App = () => {
//   const [tables, setTables] = useState<Table[]>(
//     Array.from({ length: 10 }, (_, i) => ({
//       id: i + 1,
//       active: false,
//       startTime: null,
//     }))
//   );

//   const [selected, setSelected] = useState<Table | null>(null);
//   const [receipt, setReceipt] = useState<Receipt>(null);

//   const [, force] = useState(0);

//   useEffect(() => {
//     const interval = setInterval(() => force((p) => p + 1), 1000);
//     return () => clearInterval(interval);
//   }, []);

//   const start = (id: number) => {
//     setTables((prev) =>
//       prev.map((t) =>
//         t.id === id
//           ? {
//               ...t,
//               active: true,
//               startTime: Date.now(),
//             }
//           : t
//       )
//     );
//   };

//   const stop = (id: number) => {
//     const table = tables.find((t) => t.id === id);

//     if (table?.startTime) {
//       const time = getTime(table.startTime);
//       const money = calcMoney(table.startTime);

//       setReceipt({
//         table: id,
//         time,
//         money,
//       });
//     }

//     setTables((prev) =>
//       prev.map((t) =>
//         t.id === id
//           ? {
//               ...t,
//               active: false,
//               startTime: null,
//             }
//           : t
//       )
//     );

//     setSelected(null);
//   };

//   const getTime = (start: number | null) => {
//     if (!start) return "00:00:00";

//     const diff = Math.floor((Date.now() - start) / 1000);

//     const h = String(Math.floor(diff / 3600)).padStart(2, "0");
//     const m = String(Math.floor((diff % 3600) / 60)).padStart(2, "0");
//     const s = String(diff % 60).padStart(2, "0");

//     return `${h}:${m}:${s}`;
//   };

//   const calcMoney = (start: number | null) => {
//     if (!start) return 0;

//     const hours = (Date.now() - start) / 3600000;

//     return Math.floor(hours * pricePerHour);
//   };

//   const busy = tables.filter((t) => t.active).length;

//   return (
//     <div className="layout">
//       {/* Sidebar */}
//       <div className="sidebar">
//         <h2>🎱 BILLIARD CLUB</h2>

//         <ul>
//           <li className="active">Dashboard</li>
//           <li>Stollar</li>
//           <li>Sessiyalar</li>
//           <li>Statistika</li>
//           <li>Hisobotlar</li>
//           <li>Sozlamalar</li>
//         </ul>
//       </div>

//       {/* Main */}
//       <div className="main">
//         <h1>Dashboard</h1>

//         <div className="stats">
//           <div className="card">
//             <h3>Jami stollar</h3>
//             <p>{tables.length}</p>
//           </div>

//           <div className="card green">
//             <h3>Bo‘sh</h3>
//             <p>{tables.length - busy}</p>
//           </div>

//           <div className="card red">
//             <h3>Band</h3>
//             <p>{busy}</p>
//           </div>

//           <div className="card gold">
//             <h3>Narx</h3>
//             <p>60 000 so‘m</p>
//           </div>
//         </div>

//         <div className="grid">
//           {tables.map((t) => (
//             <div
//               className="table-card"
//               key={t.id}
//               onClick={() => setSelected(t)}
//             >
//               <div className="top">
//                 <h3>Stol {t.id}</h3>

//                 <span className={t.active ? "badge red" : "badge green"}>
//                   {t.active ? "BAND" : "BO‘SH"}
//                 </span>
//               </div>

//               <img
//                 src="https://cdn-icons-png.flaticon.com/512/2972/2972185.png"
//                 alt=""
//               />

//               {t.active && (
//                 <p className="timer">{getTime(t.startTime)}</p>
//               )}

//               {!t.active ? (
//                 <button
//                   onClick={(e) => {
//                     e.stopPropagation();
//                     start(t.id);
//                   }}
//                 >
//                   Start
//                 </button>
//               ) : (
//                 <button
//                   className="stop"
//                   onClick={(e) => {
//                     e.stopPropagation();
//                     stop(t.id);
//                   }}
//                 >
//                   Stop
//                 </button>
//               )}
//             </div>
//           ))}
//         </div>
//       </div>

//       {/* Right bar */}
//       <div className="right">
//         <h2>Hozirgi sessiya</h2>

//         {selected ? (
//           <>
//             <p>Stol: {selected.id}</p>

//             <p>Vaqt: {getTime(selected.startTime)}</p>

//             <p>Jami: {calcMoney(selected.startTime)} so‘m</p>

//             {selected.active && (
//               <button
//                 className="stop big"
//                 onClick={() => stop(selected.id)}
//               >
//                 Sessiyani to‘xtatish
//               </button>
//             )}
//           </>
//         ) : (
//           <p>Stol tanlang</p>
//         )}

//         {receipt && (
//           <div className="receipt">
//             <h3>CHECK</h3>

//             <p>Stol: {receipt.table}</p>

//             <p>Vaqt: {receipt.time}</p>

//             <p>Summa: {receipt.money} so‘m</p>
//           </div>
//         )}

//         <div className="bar">
//           <h3>🍹 BAR</h3>

//           <div className="bar-item">
//             <span>Coca Cola</span>
//             <span>15 000</span>
//           </div>

//           <div className="bar-item">
//             <span>Pepsi</span>
//             <span>12 000</span>
//           </div>

//           <div className="bar-item">
//             <span>Lays</span>
//             <span>10 000</span>
//           </div>

//           <div className="bar-item">
//             <span>Hot Dog</span>
//             <span>25 000</span>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default App;
//////////////////////////////////////////////////////////////////////////////////////////////////////////
import { useState, useEffect } from "react";
import "./App.css";

type Table = {
  id: number;
  active: boolean;
  startTime: number | null;
  bar: number;
};

type Receipt = {
  table: number;
  time: string;
  money: number;
} | null;

const pricePerHour = 60000;

const App = () => {
  const [tables, setTables] = useState<Table[]>(
    Array.from({ length: 10 }, (_, i) => ({
      id: i + 1,
      active: false,
      startTime: null,
      bar: 0,
    }))
  );

  const [selected, setSelected] = useState<Table | null>(null);

  const [receipt, setReceipt] = useState<Receipt>(null);

  const [, force] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      force((p) => p + 1);
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  const start = (id: number) => {
    setTables((prev) =>
      prev.map((t) =>
        t.id === id
          ? {
              ...t,
              active: true,
              startTime: Date.now(),
            }
          : t
      )
    );
  };

  const addBar = (id: number, price: number) => {
    setTables((prev) =>
      prev.map((t) =>
        t.id === id
          ? {
              ...t,
              bar: t.bar + price,
            }
          : t
      )
    );

    setSelected((prev) =>
      prev
        ? {
            ...prev,
            bar: prev.bar + price,
          }
        : null
    );
  };

  const stop = (id: number) => {
    const table = tables.find((t) => t.id === id);

    if (table?.startTime) {
      const time = getTime(table.startTime);

      const money = calcMoney(table);

      setReceipt({
        table: id,
        time,
        money,
      });
    }

    setTables((prev) =>
      prev.map((t) =>
        t.id === id
          ? {
              ...t,
              active: false,
              startTime: null,
              bar: 0,
            }
          : t
      )
    );

    setSelected(null);
  };

  const getTime = (start: number | null) => {
    if (!start) return "00:00:00";

    const diff = Math.floor((Date.now() - start) / 1000);

    const h = String(Math.floor(diff / 3600)).padStart(2, "0");

    const m = String(Math.floor((diff % 3600) / 60)).padStart(2, "0");

    const s = String(diff % 60).padStart(2, "0");

    return `${h}:${m}:${s}`;
  };

  const calcMoney = (table: Table) => {
    if (!table.startTime) return table.bar;

    const hours = (Date.now() - table.startTime) / 3600000;

    return Math.floor(hours * pricePerHour) + table.bar;
  };

  const busy = tables.filter((t) => t.active).length;

  return (
    <div className="layout">
      {/* SIDEBAR */}
      <div className="sidebar">
        <h2>🎱 BILLIARD CLUB</h2>

        <ul>
          <li className="active">Dashboard</li>
          <li>Stollar</li>
          <li>Sessiyalar</li>
          <li>Statistika</li>
          <li>Hisobotlar</li>
          <li>Sozlamalar</li>
        </ul>
      </div>

      {/* MAIN */}
      <div className="main">
        <h1>Dashboard</h1>

        <div className="stats">
          <div className="card">
            <h3>Jami stollar</h3>
            <p>{tables.length}</p>
          </div>

          <div className="card green">
            <h3>Bo‘sh</h3>
            <p>{tables.length - busy}</p>
          </div>

          <div className="card red">
            <h3>Band</h3>
            <p>{busy}</p>
          </div>

          <div className="card gold">
            <h3>Narx</h3>
            <p>60 000 so‘m</p>
          </div>
        </div>

        {/* TABLES */}
        <div className="grid">
          {tables.map((t) => (
            <div
              className="table-card"
              key={t.id}
              onClick={() => setSelected(t)}
            >
              <div className="top">
                <h3>Stol {t.id}</h3>

                <span className={t.active ? "badge red" : "badge green"}>
                  {t.active ? "BAND" : "BO‘SH"}
                </span>
              </div>

              <img
                className="table-image"
                src="https://cdn-icons-png.flaticon.com/512/3081/3081559.png"
                alt="billiard"
              />

              {t.active && (
                <p className="timer">{getTime(t.startTime)}</p>
              )}

              {!t.active ? (
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    start(t.id);
                  }}
                >
                  Start
                </button>
              ) : (
                <button
                  className="stop"
                  onClick={(e) => {
                    e.stopPropagation();
                    stop(t.id);
                  }}
                >
                  Stop
                </button>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* RIGHT */}
      <div className="right">
        <h2>Hozirgi sessiya</h2>

        {selected ? (
          <>
            <p>Stol: {selected.id}</p>

            <p>Vaqt: {getTime(selected.startTime)}</p>

            <p>BAR: {selected.bar} so‘m</p>

            <p>Jami: {calcMoney(selected)} so‘m</p>

            {selected.active && (
              <button
                className="stop big"
                onClick={() => stop(selected.id)}
              >
                Sessiyani to‘xtatish
              </button>
            )}
          </>
        ) : (
          <p>Stol tanlang</p>
        )}

        {/* CHECK */}
        {receipt && (
          <div className="receipt">
            <h3>CHECK</h3>

            <p>Stol: {receipt.table}</p>

            <p>Vaqt: {receipt.time}</p>

            <p>Summa: {receipt.money} so‘m</p>
          </div>
        )}

        {/* BAR */}
        <div className="bar">
          <h3>🍹 BAR</h3>

          {selected ? (
            <>
              <div
                className="bar-item"
                onClick={() => addBar(selected.id, 15000)}
              >
                <span>Coca Cola</span>
                <span>15 000</span>
              </div>

              <div
                className="bar-item"
                onClick={() => addBar(selected.id, 12000)}
              >
                <span>Pepsi</span>
                <span>12 000</span>
              </div>

              <div
                className="bar-item"
                onClick={() => addBar(selected.id, 10000)}
              >
                <span>Lays</span>
                <span>10 000</span>
              </div>

              <div
                className="bar-item"
                onClick={() => addBar(selected.id, 25000)}
              >
                <span>Hot Dog</span>
                <span>25 000</span>
              </div>
            </>
          ) : (
            <p>Stol tanlang</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default App;


/////////////////////////////////////////////////////////////////////    bilard
// import { useState, useEffect } from "react";
// import "./App.css";

// type Table = {
//   id: number;
//   active: boolean;
//   startTime: number | null;
// };

// const App = () => {
//   const [tables, setTables] = useState<Table[]>(
//     Array.from({ length: 10 }, (_, i) => ({
//       id: i + 1,
//       active: false,
//       startTime: null,
//     }))
//   );

//   const [selected, setSelected] = useState<Table | null>(null);
//   const [, force] = useState(0);

//   useEffect(() => {
//     const interval = setInterval(() => force((p) => p + 1), 1000);
//     return () => clearInterval(interval);
//   }, []);

//   const start = (id: number) => {
//     setTables((prev) =>
//       prev.map((t) =>
//         t.id === id ? { ...t, active: true, startTime: Date.now() } : t
//       )
//     );
//   };

//   const stop = (id: number) => {
//     setTables((prev) =>
//       prev.map((t) =>
//         t.id === id ? { ...t, active: false, startTime: null } : t
//       )
//     );
//     setSelected(null);
//   };

//   const getTime = (start: number | null) => {
//     if (!start) return "00:00:00";
//     const diff = Math.floor((Date.now() - start) / 1000);
//     const h = String(Math.floor(diff / 3600)).padStart(2, "0");
//     const m = String(Math.floor((diff % 3600) / 60)).padStart(2, "0");
//     const s = String(diff % 60).padStart(2, "0");
//     return `${h}:${m}:${s}`;
//   };

//   const pricePerHour = 60000;

//   const calcMoney = (start: number | null) => {
//     if (!start) return 0;
//     const hours = (Date.now() - start) / 3600000;
//     return Math.floor(hours * pricePerHour);
//   };

//   const busy = tables.filter((t) => t.active).length;

//   return (
//     <div className="layout">

//       <div className="sidebar">
//         <h2>🎱 Club</h2>
//         <ul>
//           <li className="active">Dashboard</li>
//           <li>Stollar</li>
//           <li>Sessiyalar</li>
//           <li>Statistika</li>
//           <li>Hisobotlar</li>
//           <li>Sozlamalar</li>
//         </ul>
//       </div>


//       <div className="main">
//         <h1>Dashboard</h1>

//         <div className="stats">
//           <div className="card">Jami: {tables.length}</div>
//           <div className="card green">
//             Bo‘sh: {tables.length - busy}
//           </div>
//           <div className="card red">Band: {busy}</div>
//           <div className="card gold">Daromad</div>
//         </div>

//         <div className="grid">
//           {tables.map((t) => (
//             <div
//               key={t.id}
//               className="table-card"
//               onClick={() => setSelected(t)}
//             >
//               <h3>Stol {t.id}</h3>

//               <div className={`badge ${t.active ? "red" : "green"}`}>
//                 {t.active ? "BAND" : "BO‘SH"}
//               </div>

//               {t.active && (
//                 <p className="timer">{getTime(t.startTime)}</p>
//               )}

//               {!t.active ? (
//                 <button onClick={() => start(t.id)}>Start</button>
//               ) : (
//                 <button className="stop" onClick={() => stop(t.id)}>
//                   Stop
//                 </button>
//               )}
//             </div>
//           ))}
//         </div>
//       </div>


//       <div className="right">
//         <h3>Hozirgi sessiya</h3>

//         {selected ? (
//           <>
//             <p>Stol: {selected.id}</p>
//             <p>Vaqt: {getTime(selected.startTime)}</p>
//             <p>Jami: {calcMoney(selected.startTime)} so‘m</p>

//             {selected.active && (
//               <button
//                 className="stop big"
//                 onClick={() => stop(selected.id)}
//               >
//                 Sessiyani
//               </button>
//             )}
//           </>
//         ) : (
//           <p>Stol tanlang</p>
//         )}
//       </div>
//     </div>
//   );
// };

// export default App; 


////////////////////////////////////////////////// nash proekt
// import { Link, Route, Routes } from "react-router-dom";
// import Home from "./Home";
// import SignIn from "./signln";
// import SignUp from "./signUp";
// import { signOut } from "firebase/auth";
// import { auth } from "../frebase.config";

// const App = () => {
//   function getOut() {
//     signOut(auth);
//   }

//   return (
//     <div>
//       <nav className="d-flex bg-info px-5 py-3 justify-content-between align-items-center">
//         <Link style={{ textDecoration: "none" }} to="/">
//           <h1 className="text-white">Logo</h1>
//         </Link>

//         <Link to="/sign-in" className="btn btn-light">
//           Sign In
//         </Link>

//         <button className="btn btn-danger" onClick={getOut}>
//           Sign
//         </button>
//       </nav>

//       <Routes>
//         <Route path="/" element={<Home />} />
//         <Route path="/sign-in" element={<SignIn />} />
//         <Route path="/sign-up" element={<SignUp />} />
//       </Routes> 
//     </div>
//   ); 
// };

// export default App;

///////////////////////////////////////////////////////////////////////////////


// import AdminPage from "./pages/AdminPage";

// import HomePage from "./pages/HomePage";

// import SellerPage from "./pages/SellerPage";

// import MyOrders from "./pages/MyOrders";

// const App = () => {
          
//   return (
    
//     <div>

//       <AdminPage />

//       <HomePage />

//       <SellerPage />

//       <MyOrders />

//     </div>

//   );

// };

// export default App;

