import { useEffect, useState } from "react";
import {
    getDocs,
    collection,
    deleteDoc,
    doc,
    addDoc,
    updateDoc,
} from "firebase/firestore";
import { db } from "../frebase.config";

interface User {
    name: string;
    age: number;
    married: boolean;
    id: string;
}

const Home = () => {
    const [users, setUsers] = useState<User[]>([]);
    const [current, setCurrent] = useState<null | string>(null);

    useEffect(() => {
        getUsers();
    }, []);

    function getUsers() {
        const getCol = collection(db, "users");

        getDocs(getCol).then((res) => {
            const a = res.docs.map((item) => {
                return { ...item.data(), id: item.id } as User;
            });

            setUsers(a);
        });
    }

    function delItem(id: string) {
        const getCol = collection(db, "users");
        const oneDoc = doc(getCol, id);

        deleteDoc(oneDoc).then(() => {
            getUsers();
        });
    }

    function addUser() {
        const getCol = collection(db, "users");

        if (current === null) {
            addDoc(getCol, {
                name: "muhaammad",
                age: 15,
                married: false,
            }).then(() => {
                getUsers();
            });
        } else {
            const oneDoc = doc(getCol, current);

            updateDoc(oneDoc, {
                name: "MAGA",
                age: 99,
                married: true,
            }).then(() => {
                getUsers();
                setCurrent(null);
            });
        }
    }

    function editItem(id: string) {
        setCurrent(id);
    }

    return (
        <div>
            <button className="btn btn-dark" onClick={addUser}>
                add
            </button>

            <table className="table">
                <thead>
                    <tr>
                        <th>#</th>
                        <th>Name</th>
                        <th>Age</th>
                        <th>Married</th>
                    </tr>
                </thead>

                <tbody>
                    {users.map((item, i) => {
                        return (
                            <tr key={item.id}>
                                <td>{i + 1}</td>
                                <td>{item.name}</td>
                                <td>{item.age}</td>
                                <td>{item.married ? "ok" : "no"}</td>
                                <td>
                                    <button
                                        onClick={() => delItem(item.id)}
                                        className="btn btn-dark"
                                    >
                                        x
                                    </button>
                                    <button
                                        onClick={() => editItem(item.id)}
                                        className="btn btn-dark"
                                    >
                                        edit
                                    </button>
                                </td>
                            </tr>
                        );
                    })}
                </tbody>
            </table>
        </div>
    );
};

export default Home;