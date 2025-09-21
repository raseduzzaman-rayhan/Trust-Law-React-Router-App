import { toast } from "react-toastify";

const getBookedAppointment = () => {
    const bookedLawyerSTR = localStorage.getItem("bookedList");
    if (bookedLawyerSTR) {
        return JSON.parse(bookedLawyerSTR);
    } else {
        return [];
    }
};

const addToBookedDB = (id) => {
    const bookedLawyerData = getBookedAppointment();
    const stringId = String(id); // সবসময় string হিসেবে রাখব

    if (bookedLawyerData.includes(stringId)) {
        toast("Already Booked");
    } else {
        bookedLawyerData.push(stringId);
        localStorage.setItem("bookedList", JSON.stringify(bookedLawyerData));
        toast("You booked this Lawyer!");
    }
};

const removeBookedDB = (id) => {
    const bookedLawyerData = getBookedAppointment();
    const stringId = String(id); // remove করার সময়ও string এ কনভার্ট
    const updated = bookedLawyerData.filter(item => item !== stringId);
    localStorage.setItem("bookedList", JSON.stringify(updated));
    toast("Removed Booking!");
};

export { addToBookedDB, getBookedAppointment, removeBookedDB };
