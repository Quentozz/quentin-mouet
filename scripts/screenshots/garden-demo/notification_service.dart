// DEMO STUB (screenshot copy only): no Firebase, no network.
import 'package:firebase_messaging/firebase_messaging.dart' show AuthorizationStatus;
import 'package:flutter/material.dart';
import 'package:go_router/go_router.dart';

class NotificationService {
  static final NotificationService _instance = NotificationService._();
  factory NotificationService() => _instance;
  NotificationService._();

  final scaffoldMessengerKey = GlobalKey<ScaffoldMessengerState>();

  void init(GoRouter router) {}
  Future<AuthorizationStatus> permissionStatus() async => AuthorizationStatus.authorized;
  Future<void> openSettings() async {}
  Future<bool> requestPermissions() async => true;
  Future<void> registerFcmToken() async {}
  Future<void> deleteFcmToken() async {}
}
