import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:footwear_client/main.dart';
import 'package:footwear_client/pages/login_page.dart';

void main() {
  testWidgets('App starts on the login page', (WidgetTester tester) async {
    await tester.pumpWidget(const MyApp());

    expect(find.byType(LoginPage), findsOneWidget);
    expect(find.byType(Scaffold), findsOneWidget);
  });
}
