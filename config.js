const admin = require('firebase-admin')
const path = require('path')

//eAccountPath = path.resolve(__dirname, process.env.GOOGLE_APPLICATION_CREDENTIALS || './firebase-adminsdk.json')
//const serviceAccount = require(serviceAccountPath)

const serviceAccount = JSON.parse(process.env.GOOGLE_APPLICATION_CREDENTIALS)
if (serviceAccount.private_key) {
  serviceAccount.private_key = serviceAccount.private_key.replace(/\\n/g, '\n')
}


admin.initializeApp({
  credential: admin.credential.cert(serviceAccount)
})

const db = admin.firestore()

console.log('Firebase Admin initialized, Firestore connected.')

module.exports = { admin, db }
