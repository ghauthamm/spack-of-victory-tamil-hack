import { ref, push, get, query, orderByChild, equalTo, update } from 'firebase/database';
import { database } from '../config/firebase';
import { v4 as uuidv4 } from 'uuid';

export interface Appointment {
  id: string;
  patientId: string;
  doctorId: string;
  patientName: string;
  doctorName: string;
  symptoms: string;
  preferredTime: string;
  status: 'pending' | 'confirmed' | 'completed' | 'cancelled';
  meetingLink?: string;
  createdAt: string;
  updatedAt: string;
}

export const bookAppointment = async (appointmentData: Omit<Appointment, 'id' | 'createdAt' | 'updatedAt'>) => {
  try {
    const appointmentId = uuidv4();
    const appointmentRef = ref(database, `appointments/${appointmentId}`);
    
    const appointment: Appointment = {
      ...appointmentData,
      id: appointmentId,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    
    await push(appointmentRef, appointment);
    return appointment;
  } catch (error) {
    throw error;
  }
};

export const getPatientAppointments = async (patientId: string) => {
  try {
    const appointmentsRef = ref(database, 'appointments');
    const appointmentsQuery = query(appointmentsRef, orderByChild('patientId'), equalTo(patientId));
    const snapshot = await get(appointmentsQuery);
    
    const appointments: Appointment[] = [];
    snapshot.forEach((child) => {
      appointments.push(child.val());
    });
    
    return appointments;
  } catch (error) {
    throw error;
  }
};

export const getDoctorAppointments = async (doctorId: string) => {
  try {
    const appointmentsRef = ref(database, 'appointments');
    const appointmentsQuery = query(appointmentsRef, orderByChild('doctorId'), equalTo(doctorId));
    const snapshot = await get(appointmentsQuery);
    
    const appointments: Appointment[] = [];
    snapshot.forEach((child) => {
      appointments.push(child.val());
    });
    
    return appointments;
  } catch (error) {
    throw error;
  }
};

export const updateAppointmentStatus = async (appointmentId: string, status: Appointment['status'], meetingLink?: string) => {
  try {
    const appointmentRef = ref(database, `appointments/${appointmentId}`);
    const updateData: Partial<Appointment> = {
      status,
      updatedAt: new Date().toISOString(),
    };
    
    if (meetingLink) {
      updateData.meetingLink = meetingLink;
    }
    
    await update(appointmentRef, updateData);
  } catch (error) {
    throw error;
  }
};