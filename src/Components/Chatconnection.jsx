import { HubConnectionBuilder } from '@microsoft/signalr';
import { HUB_URL } from '../utils/apiBase';

// Assuming you store your token in localStorage, a cookie, or React Context
const token = localStorage.getItem('your_access_token'); 

const connection = new HubConnectionBuilder()
    .withUrl(HUB_URL, {
        accessTokenFactory: () => token
    })
    .withAutomaticReconnect()
    .build();