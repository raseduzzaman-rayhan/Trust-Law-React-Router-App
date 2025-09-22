import React, { useEffect, useState } from 'react';
import CancelAppointment from '../../components/CancelAppointment/CancelAppointment';
import { useLoaderData } from 'react-router';
import { getBookedAppointment, removeBookedDB } from '../../utility/addToDB';
import { ToastContainer } from 'react-toastify';
import Recharts from '../../components/Recharts/Recharts';


const MyBookings = () => {

    const [bookedList, setBookedList] = useState([]);

    const data = useLoaderData();

    useEffect(() => {
        const bookedLawyerData = getBookedAppointment();
        const convertedBookedLawyerId = bookedLawyerData.map(id => parseInt(id));
        const myBookedLawyer = data.filter(lawyer => convertedBookedLawyerId.includes(lawyer.id));
        // console.log(myBookedLawyer);
        setBookedList(myBookedLawyer);
    }, []);


    const handleRemoveAppoinment = (id) => {
        // console.log(id);
        removeBookedDB(id);
        setBookedList(prev => prev.filter(lawyer => lawyer.id !== id));
    }

    return (
        <div className="max-w-6xl min-h-screen mx-auto p-6 space-y-6">
            {/* charts */}
            <div className="">
                {
                    bookedList.length > 0 && <Recharts bookedList={bookedList}></Recharts>
                }
            </div>

            {/* Header */}
            <div className="bg-gray-100 p-6 rounded-lg text-center border-2 border-blue-50">
                <h2 className="text-3xl font-extrabold">My Today Appointments : {bookedList.length}</h2>
                <p className="text-gray-600 mt-2">
                    Our platform connects you with verified, experienced Lawyers across various specialties — all at your convenience.
                </p>
            </div>

            {/* Appointment Section */}
            <div className="flex flex-col gap-5">
                {
                    bookedList.map(singleLawyer => <CancelAppointment
                        key={singleLawyer.id}
                        singleLawyer={singleLawyer}
                        handleRemoveAppoinment={handleRemoveAppoinment}
                    ></CancelAppointment>)
                }
            </div>


            <ToastContainer />
        </div>
    );
};

export default MyBookings;