// Firestore Database Service
import {
  collection,
  doc,
  getDoc,
  getDocs,
  addDoc,
  updateDoc,
  deleteDoc,
  query,
  where,
  orderBy,
  limit,
  onSnapshot,
  Query,
  DocumentData,
  CollectionReference,
  Timestamp,
} from 'firebase/firestore';
import { db } from './firebase';

// Generic collection reference
export function getCollection<T = DocumentData>(collectionName: string): CollectionReference<T> {
  return collection(db, collectionName) as CollectionReference<T>;
}

// Generic document reference
export function getDocRef(collectionName: string, docId: string) {
  return doc(db, collectionName, docId);
}

// Get a single document
export async function getDocument<T = DocumentData>(
  collectionName: string,
  docId: string
): Promise<T | null> {
  try {
    const docRef = getDocRef(collectionName, docId);
    const docSnap = await getDoc(docRef);
    
    if (docSnap.exists()) {
      return { id: docSnap.id, ...docSnap.data() } as T;
    }
    return null;
  } catch (error) {
    console.error('Error getting document:', error);
    throw error;
  }
}

// Get all documents from a collection
export async function getCollectionData<T = DocumentData>(
  collectionName: string
): Promise<T[]> {
  try {
    const collectionRef = getCollection<T>(collectionName);
    const querySnapshot = await getDocs(collectionRef);
    
    return querySnapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    } as T));
  } catch (error) {
    console.error('Error getting collection:', error);
    throw error;
  }
}

// Add a new document
export async function addDocument<T = DocumentData>(
  collectionName: string,
  data: T
): Promise<string> {
  try {
    const collectionRef = getCollection<T>(collectionName);
    const docRef = await addDoc(collectionRef, {
      ...data,
      createdAt: Timestamp.now(),
      updatedAt: Timestamp.now()
    });
    return docRef.id;
  } catch (error) {
    console.error('Error adding document:', error);
    throw error;
  }
}

// Update a document
export async function updateDocument<T = DocumentData>(
  collectionName: string,
  docId: string,
  data: Partial<T>
): Promise<void> {
  try {
    const docRef = getDocRef(collectionName, docId);
    await updateDoc(docRef, {
      ...data,
      updatedAt: Timestamp.now()
    });
  } catch (error) {
    console.error('Error updating document:', error);
    throw error;
  }
}

// Delete a document
export async function deleteDocument(
  collectionName: string,
  docId: string
): Promise<void> {
  try {
    const docRef = getDocRef(collectionName, docId);
    await deleteDoc(docRef);
  } catch (error) {
    console.error('Error deleting document:', error);
    throw error;
  }
}

// Query documents with conditions
export async function queryDocuments<T = DocumentData>(
  collectionName: string,
  conditions: Array<{ field: string; operator: '==' | '!=' | '>' | '<' | '>=' | '<=' | 'array-contains'; value: any }>,
  orderByField?: string,
  limitCount?: number
): Promise<T[]> {
  try {
    let q: Query<T> = query(getCollection<T>(collectionName));
    
    // Add where conditions
    conditions.forEach(condition => {
      q = query(q, where(condition.field, condition.operator, condition.value));
    });
    
    // Add ordering
    if (orderByField) {
      q = query(q, orderBy(orderByField));
    }
    
    // Add limit
    if (limitCount) {
      q = query(q, limit(limitCount));
    }
    
    const querySnapshot = await getDocs(q);
    return querySnapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    } as T));
  } catch (error) {
    console.error('Error querying documents:', error);
    throw error;
  }
}

// Real-time listener for document changes
export function listenToDocument<T = DocumentData>(
  collectionName: string,
  docId: string,
  callback: (data: T | null) => void,
  errorCallback?: (error: Error) => void
): () => void {
  const docRef = getDocRef(collectionName, docId);
  
  const unsubscribe = onSnapshot(
    docRef,
    (docSnap) => {
      if (docSnap.exists()) {
        callback({ id: docSnap.id, ...docSnap.data() } as T);
      } else {
        callback(null);
      }
    },
    errorCallback
  );
  
  return unsubscribe;
}

// Real-time listener for collection changes
export function listenToCollection<T = DocumentData>(
  collectionName: string,
  callback: (data: T[]) => void,
  errorCallback?: (error: Error) => void
): () => void {
  const collectionRef = getCollection<T>(collectionName);
  
  const unsubscribe = onSnapshot(
    collectionRef,
    (querySnapshot) => {
      const data = querySnapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      } as T));
      callback(data);
    },
    errorCallback
  );
  
  return unsubscribe;
}

// User-specific helpers
export async function getUserData(userId: string): Promise<DocumentData | null> {
  return getDocument('users', userId);
}

export async function updateUserData(userId: string, data: Partial<DocumentData>): Promise<void> {
  return updateDocument('users', userId, data);
}

export async function createUserProfile(userId: string, data: DocumentData): Promise<string> {
  return addDocument('users', { uid: userId, ...data });
}
