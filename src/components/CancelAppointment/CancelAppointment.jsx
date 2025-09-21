import React from 'react';
import { GrUserExpert } from 'react-icons/gr';


const CancelAppointment = ({ singleLawyer, handleRemoveAppoinment }) => {

    const { id, name, specialty, fee } = singleLawyer;

    return (
        <div className="bg-white p-6 rounded-lg shadow space-y-4 border-2 border-blue-50">
            <div className="flex flex-col sm:flex-row items-center justify-between border-b-2 border-dashed border-blue-100 pt-4 gap-3">
                <div className="py-3 pl-1">
                    <h1 className="text-gray-600 text-xl font-medium">{name}</h1>
                    <span className='flex items-center gap-1  mt-1.5'>
                        <GrUserExpert className='text-blue-500' />
                        <p className="text-gray-600 text-sm">{specialty}</p>
                    </span>
                </div>
                <p className='pr-1 text-gray-600 font-mono'>Appointment Fee : <span className='text-green-500'> {fee}</span> Taka</p>
            </div>
            <button onClick={() => handleRemoveAppoinment(id)} className="w-full text-orange-600 border-[1.5px] border-orange-500 py-3 rounded-full font-semibold px-8 shadow-lg transform transition duration-300 hover:text-white hover:bg-orange-600 focus:ring-orange-600 hover:scale-105 focus:outline-none focus:ring-2 focus:ring-offset-2">
                Cancel Appointment
            </button>


        </div>
    );
};

export default CancelAppointment;