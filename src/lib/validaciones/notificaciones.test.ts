import assert from "node:assert/strict";
import { test } from "node:test";
import { esquemaGestionarNotificaciones } from "./notificaciones";

test("Web Push acepta suscripciones de los proveedores compatibles", () => {
  const endpoints = [
    "https://fcm.googleapis.com/fcm/send/dispositivo",
    "https://web.push.apple.com/dispositivo",
    "https://updates.push.services.mozilla.com/wpush/v2/dispositivo",
    "https://wns2.notify.windows.com/?token=dispositivo",
  ];

  for (const endpoint of endpoints) {
    assert.equal(esquemaGestionarNotificaciones.safeParse({
      operacion: "probar",
      endpoint,
    }).success, true, endpoint);
  }
});

test("Web Push rechaza destinos ajenos al proveedor o alterados", () => {
  const endpoints = [
    "",
    "esto no es una URL",
    "https:",
    "https://127.0.0.1/notificaciones",
    "https://web.push.apple.com.ejemplo.com/dispositivo",
    "https://fcm.googleapis.com@ejemplo.com/fcm/send/dispositivo",
    "https://usuario@fcm.googleapis.com/fcm/send/dispositivo",
    "http://fcm.googleapis.com/fcm/send/dispositivo",
    "https://fcm.googleapis.com:444/fcm/send/dispositivo",
    "https://fcm.googleapis.com/otra-api",
  ];

  for (const endpoint of endpoints) {
    assert.equal(esquemaGestionarNotificaciones.safeParse({
      operacion: "probar",
      endpoint,
    }).success, false, endpoint);
  }
});
