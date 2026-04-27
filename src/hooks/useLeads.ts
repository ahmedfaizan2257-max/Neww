import { useState, useEffect } from 'react';
import { collection, query, orderBy, onSnapshot, addDoc, updateDoc, doc, deleteDoc, serverTimestamp } from 'firebase/firestore';
import { db } from '../firebase';

export interface Lead {
  id: string;
  name: string;
  email: string;
  phone: string;
  company: string;
  status: 'new' | 'contacted' | 'qualified' | 'lost';
  score: number;
  notes: string;
  ownerId: string;
  createdAt: any;
  updatedAt?: any;
}

export function useLeads() {
  const [leads, setLeads] = useState<Lead[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const q = query(collection(db, 'leads'), orderBy('createdAt', 'desc'));
    
    return onSnapshot(q, (snapshot) => {
      const leadData = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      })) as Lead[];
      setLeads(leadData);
      setLoading(false);
    }, (error) => {
      console.error("Firestore error:", error);
      setLoading(false);
    });
  }, []);

  const addLead = async (lead: Omit<Lead, 'id' | 'createdAt' | 'updatedAt'>) => {
    await addDoc(collection(db, 'leads'), {
      ...lead,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp()
    });
  };

  const updateLeadStatus = async (id: string, status: Lead['status']) => {
    const leadRef = doc(db, 'leads', id);
    await updateDoc(leadRef, { 
      status,
      updatedAt: serverTimestamp()
    });
  };

  const deleteLead = async (id: string) => {
    await deleteDoc(doc(db, 'leads', id));
  };

  return { leads, loading, addLead, updateLeadStatus, deleteLead };
}
