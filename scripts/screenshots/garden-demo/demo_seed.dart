// DEMO DATA (screenshot copy only). Entirely fictional: no network, no real account.
import 'dart:convert';

import 'package:drift/drift.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:flutter_riverpod/misc.dart' show Override;
import 'package:shared_preferences/shared_preferences.dart';
import 'package:supabase_flutter/supabase_flutter.dart';

import 'data/local/app_database.dart';
import 'data/remote/weather_service.dart';
import 'data/repositories/garden_repository.dart';
import 'domain/models/weather_forecast.dart';
import 'domain/providers/auth_provider.dart';
import 'features/home/home_weather_provider.dart';

const demoUserId = 'demo-user-0001';

class _FakeWeather extends WeatherService {
  @override
  Future<WeatherForecast> getForecast({required double lat, required double lon}) async {
    final now = DateTime.now();
    return WeatherForecast(
      fetchedAt: now,
      daily: List.generate(
        7,
        (i) => DailyWeather(
          date: DateTime(now.year, now.month, now.day + i),
          precipitationSum: i == 2 ? 4.0 : 0.0,
          et0FaoEvapotranspiration: 1.2,
          temperatureMax: 21,
          temperatureMin: 12,
        ),
      ),
    );
  }
}

List<Override> demoOverrides(AppDatabase db) => [
      appDatabaseProvider.overrideWith((ref) => db),
      currentUserProvider.overrideWithValue(User(
        id: demoUserId,
        appMetadata: const {'provider': 'email'},
        userMetadata: const {'full_name': 'Camille Martin'},
        aud: 'authenticated',
        createdAt: '2025-01-01T00:00:00Z',
        email: 'camille@example.com',
      )),
      authStateProvider.overrideWith((ref) => const Stream.empty()),
      weatherServiceProvider.overrideWithValue(_FakeWeather()),
      homeWeatherProvider.overrideWith((ref) async => const HomeWeatherData(
            tempMax: 21,
            tempMin: 12,
            cityName: 'Nantes',
            lat: 47.2,
            lon: -1.55,
          )),
    ];

Future<AppDatabase> buildSeededDb() async {
  final prefs = await SharedPreferences.getInstance();
  await prefs.setBool('jardin_tuto_done', true);

  final db = AppDatabase();
  await db.clearUserData();
  final now = DateTime.now();
  DateTime d(double days) => now.add(Duration(minutes: (days * 24 * 60).round()));

  final jardinId = await db.into(db.jardinTable).insert(JardinTableCompanion.insert(
        userId: demoUserId,
        name: 'Mon appartement',
        supabaseId: const Value('demo-jardin-1'),
        isSynced: const Value(true),
      ));

  Future<int> room(String sid, String name, String icon, {bool outdoor = false}) =>
      db.into(db.gardenTable).insert(GardenTableCompanion.insert(
            userId: demoUserId,
            name: name,
            supabaseId: Value(sid),
            jardinId: Value(jardinId),
            icon: Value(icon),
            isOutdoor: Value(outdoor),
            isSynced: const Value(true),
          ));

  final salon = await room('demo-room-1', 'Salon', '🛋️');
  final cuisine = await room('demo-room-2', 'Cuisine', '🍳');
  final chambre = await room('demo-room-3', 'Chambre', '🛏️');
  final balcon = await room('demo-room-4', 'Balcon', '🌿', outdoor: true);

  Future<void> species(String sid, String sci, List<String> fr, int freq, String light, String care,
      {String? family, bool toxicPets = false, String? desc}) {
    return db.into(db.plantSpeciesTable).insertOnConflictUpdate(PlantSpeciesTableCompanion.insert(
          scientificName: sci,
          supabaseId: Value(sid),
          commonNamesFrJson: Value(jsonEncode(fr)),
          commonNamesJson: Value(jsonEncode(fr)),
          family: Value(family),
          waterFrequencyDays: Value(freq),
          waterFrequencySummer: Value((freq * 0.7).round()),
          waterFrequencyWinter: Value((freq * 1.6).round()),
          sunlightType: Value(light),
          careInstructions: Value(care),
          description: Value(desc),
          isToxicPets: Value(toxicPets),
          growthSeasonsJson: const Value('["spring","summer"]'),
        ));
  }

  await species('sp-monstera', 'Monstera deliciosa', ['Monstera', 'Plante gruyère'], 7, 'lumière vive indirecte',
      'Arroser quand les 3 premiers centimètres de terreau sont secs. Aime l\'humidité ambiante.',
      family: 'Araceae', toxicPets: true,
      desc: 'Grande plante d\'intérieur aux feuilles perforées, originaire d\'Amérique centrale.');
  await species('sp-ficus', 'Ficus lyrata', ['Ficus lyré'], 8, 'lumière vive',
      'Éviter les courants d\'air et les déplacements. Arrosage modéré, terreau légèrement sec entre deux arrosages.',
      family: 'Moraceae', toxicPets: true);
  await species('sp-sansevieria', 'Dracaena trifasciata', ['Sansevière', 'Langue de belle-mère'], 14, 'mi-ombre à plein soleil',
      'Très résistante. Laisser sécher complètement le terreau entre deux arrosages.', family: 'Asparagaceae');
  await species('sp-pothos', 'Epipremnum aureum', ['Pothos'], 7, 'ombre à lumière indirecte',
      'Supporte un oubli d\'arrosage. Idéal en suspension.', family: 'Araceae', toxicPets: true);
  await species('sp-zz', 'Zamioculcas zamiifolia', ['Zamioculcas'], 14, 'lumière faible à indirecte',
      'Réserves d\'eau dans les rhizomes : arroser peu.', family: 'Araceae');
  await species('sp-basilic', 'Ocimum basilicum', ['Basilic'], 3, 'plein soleil',
      'Garder le terreau frais. Pincer les fleurs pour prolonger la récolte.', family: 'Lamiaceae');
  await species('sp-menthe', 'Mentha x piperita', ['Menthe poivrée'], 3, 'soleil à mi-ombre',
      'Aime les sols frais. Rempoter chaque année.', family: 'Lamiaceae');
  await species('sp-ciboulette', 'Allium schoenoprasum', ['Ciboulette'], 4, 'soleil',
      'Couper régulièrement à 3 cm du sol pour stimuler la repousse.', family: 'Amaryllidaceae');
  await species('sp-orchidee', 'Phalaenopsis amabilis', ['Orchidée papillon', 'Orchidée'], 9, 'lumière vive indirecte',
      'Faire tremper les racines 10 minutes puis laisser égoutter.', family: 'Orchidaceae');
  await species('sp-lavande', 'Lavandula angustifolia', ['Lavande'], 10, 'plein soleil',
      'Sol drainé, arrosage très modéré une fois installée.', family: 'Lamiaceae');
  await species('sp-geranium', 'Pelargonium zonale', ['Géranium'], 4, 'plein soleil',
      'Arroser au pied, sans mouiller le feuillage. Supprimer les fleurs fanées.', family: 'Geraniaceae');
  await species('sp-monstera-adansonii', 'Monstera adansonii', ['Monstera adansonii'], 7, 'lumière vive indirecte', 'Voir Monstera.');
  await species('sp-monstera-obliqua', 'Monstera obliqua', ['Monstera obliqua'], 7, 'lumière vive indirecte', 'Voir Monstera.');

  Future<void> plant(String sid, int gardenId, String sp, double lastDays, double nextDays,
      {String? nickname, String type = 'indoor', double? x, double? y, String? surface, String? notes}) {
    return db.into(db.plantTable).insert(PlantTableCompanion.insert(
          userId: demoUserId,
          gardenId: gardenId,
          supabaseId: Value(sid),
          speciesSupabaseId: Value(sp),
          nickname: Value(nickname),
          plantType: Value(type),
          lastWateredAt: Value(d(lastDays)),
          nextWateringDate: Value(d(nextDays)),
          layoutX: Value(x),
          layoutY: Value(y),
          layoutSurface: Value(surface),
          notes: Value(notes),
          addedAt: Value(d(-60)),
          isSynced: const Value(true),
        ));
  }

  await plant('demo-p1', salon, 'sp-monstera', -6, -0.2, nickname: 'Monsieur Monstera', x: 25, y: 60, surface: 'floor',
      notes: 'Acheté au marché en mars. Tuteur à prévoir.');
  await plant('demo-p2', salon, 'sp-ficus', -8, -1, x: 72, y: 40, surface: 'floor');
  await plant('demo-p3', salon, 'sp-sansevieria', -10, 8, x: 55, y: 78, surface: 'floor');
  await plant('demo-p4', salon, 'sp-pothos', -5, 1.5, x: 45, y: 15, surface: 'floor');
  await plant('demo-p5', salon, 'sp-zz', -3, 10, x: 15, y: 25, surface: 'floor');
  await plant('demo-p6', cuisine, 'sp-basilic', -3, -0.1, x: 30, y: 50, surface: 'floor');
  await plant('demo-p7', cuisine, 'sp-menthe', -2, 1, x: 65, y: 55, surface: 'floor');
  await plant('demo-p8', cuisine, 'sp-ciboulette', -2, 2, x: 48, y: 25, surface: 'floor');
  await plant('demo-p9', chambre, 'sp-orchidee', -4, 4, x: 50, y: 50, surface: 'floor');
  await plant('demo-p10', balcon, 'sp-lavande', -5, 4, type: 'balcony', x: 30, y: 50, surface: 'floor');
  await plant('demo-p11', balcon, 'sp-geranium', -3, 0.5, type: 'balcony', x: 68, y: 45, surface: 'floor');

  return db;
}
