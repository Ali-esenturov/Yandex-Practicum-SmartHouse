# Warmhouse management system

# Задание 1. Анализ и планирование

### 1. Описание функциональности монолитного приложения

**Управление датчиками:**

- Система поддерживает создание/обновление/удаление датчиков

**Управление отоплением:**

- Пользователи могут включить/выключить датчик отопления и настроить температуру

**Мониторинг температуры:**

- Пользователи могут получить данные со всех датчиков
- Система поддерживает получение данных о конкретном датчике

### 2. Анализ архитектуры монолитного приложения

В проекте используется язык программирования Go и База данных PostgreSQL.
Система развертывается с использованием технологии Docker Compose в двух контейнерах:
для самой системы (Backend) и для Базы данных (Postgres).

Система предоставляет API, через который можно взаимодействовать с ней.
Взаимодействие синхронное, все запросы обрабатываются последовательно.
Все компоненты системы (обработчики запросов, бизнес логика, работа с данными)
находятся в рамках одной кодовой базы.


### 3. Определение доменов и границы контекстов

Домен: Управление датчиками отопления
- Поддомен: Регистрация датчика в системе
- Поддомен: Обновление датчика в системе
- Поддомен: Удаление датчика из системы

Домен: Управление отоплением (Настройка датчика отопления - статус, температура)

Домен: Мониторинг датчиков (получение данных о состоянии датчиков)

### **4. Проблемы монолитного решения**

- Для развертывания требуется полная остановка приложения
- Ограничена масштабируемость
- Не поддерживаются другие умные устройства кроме датчиков отопления
- Нет возможности автономного подключения и настройки устройств

### 5. Визуализация контекста системы — диаграмма С4

```markdown
[Визуализация контекста монолитной системы](https://github.com/Ali-esenturov/Yandex-Practicum-warmhouse-sprint-1/blob/warmhouse/diagrams/context/monolith-context-diagram.puml)
```

# Задание 2. Проектирование микросервисной архитектуры

**Диаграмма контейнеров (Containers)**

```markdown
[Containers diagram](https://github.com/Ali-esenturov/Yandex-Practicum-warmhouse-sprint-1/blob/warmhouse/diagrams/containers/microservices-container-diagram.puml)
```

**Диаграмма компонентов (Components)**

```markdown
[sensors-service component diagram](https://github.com/Ali-esenturov/Yandex-Practicum-warmhouse-sprint-1/blob/warmhouse/diagrams/components/sensors-service-component-diagram.puml)
```
```markdown
[commands-executor component diagram](https://github.com/Ali-esenturov/Yandex-Practicum-warmhouse-sprint-1/blob/warmhouse/diagrams/components/commands-executor-component-diagram.puml)
```
```markdown
[telemetry-service component diagram](https://github.com/Ali-esenturov/Yandex-Practicum-warmhouse-sprint-1/blob/warmhouse/diagrams/components/telemetry-service-component-diagram.puml)
```
```markdown
[camera-service component diagram](https://github.com/Ali-esenturov/Yandex-Practicum-warmhouse-sprint-1/blob/warmhouse/diagrams/components/camera-service-component-diagram.puml)
```

**Диаграмма кода (Code)**

```markdown
[sensors-service code diagram](https://github.com/Ali-esenturov/Yandex-Practicum-warmhouse-sprint-1/blob/warmhouse/diagrams/code/sensors-service-code-diagram.puml)
```
```markdown
[telemetry-service code diagram](https://github.com/Ali-esenturov/Yandex-Practicum-warmhouse-sprint-1/blob/warmhouse/diagrams/code/telemetry-service-code-diagram.puml)
```

# Задание 3. Разработка ER-диаграммы

```markdown
[ER diagram](https://github.com/Ali-esenturov/Yandex-Practicum-warmhouse-sprint-1/blob/warmhouse/diagrams/ER/to-be-database-diagram.puml)
```

# Задание 4. Создание и документирование API

### 1. Тип API

Я использовал REST API поскольку он самый простой и удобный в реализации.
Взаимодействие между микросервисами и внешними системами может развиваться дальше итеративно
при реальной необходимости после анализа функционирования системы.

### 2. Документация API

```markdown
[sensors-service-api](https://github.com/Ali-esenturov/Yandex-Practicum-warmhouse-sprint-1/blob/warmhouse/swagger/sensors-service-api.yaml)
```

```markdown
[commands-executor-api](https://github.com/Ali-esenturov/Yandex-Practicum-warmhouse-sprint-1/blob/warmhouse/swagger/commands-executor-api.yaml)
```

```markdown
[telemetry-service-api](https://github.com/Ali-esenturov/Yandex-Practicum-warmhouse-sprint-1/blob/warmhouse/swagger/telemetry-service-api.yaml)
```

```markdown
[camera-service-api](https://github.com/Ali-esenturov/Yandex-Practicum-warmhouse-sprint-1/blob/warmhouse/swagger/camera-service-api.yaml)
```

# Задание 5. Работа с docker и docker-compose

Перейдите в apps.

Там находится приложение-монолит для работы с датчиками температуры. В README.md описано как запустить решение.

Вам нужно:

1) сделать простое приложение temperature-api на любом удобном для вас языке программирования, которое при запросе /temperature?location= будет отдавать рандомное значение температуры.

Locations - название комнаты, sensorId - идентификатор названия комнаты

```
	// If no location is provided, use a default based on sensor ID
	if location == "" {
		switch sensorID {
		case "1":
			location = "Living Room"
		case "2":
			location = "Bedroom"
		case "3":
			location = "Kitchen"
		default:
			location = "Unknown"
		}
	}

	// If no sensor ID is provided, generate one based on location
	if sensorID == "" {
		switch location {
		case "Living Room":
			sensorID = "1"
		case "Bedroom":
			sensorID = "2"
		case "Kitchen":
			sensorID = "3"
		default:
			sensorID = "0"
		}
	}
```

2) Приложение следует упаковать в Docker и добавить в docker-compose. Порт по умолчанию должен быть 8081

3) Кроме того для smart_home приложения требуется база данных - добавьте в docker-compose файл настройки для запуска postgres с указанием скрипта инициализации ./smart_home/init.sql

Для проверки можно использовать Postman коллекцию smarthome-api.postman_collection.json и вызвать:

- Create Sensor
- Get All Sensors

Должно при каждом вызове отображаться разное значение температуры

Ревьюер будет проверять точно так же.


# **Задание 6. Разработка MVP**

Необходимо создать новые микросервисы и обеспечить их интеграции с существующим монолитом для плавного перехода к микросервисной архитектуре. 

### **Что нужно сделать**

1. Создайте новые микросервисы для управления телеметрией и устройствами (с простейшей логикой), которые будут интегрированы с существующим монолитным приложением. Каждый микросервис на своем ООП языке.
2. Обеспечьте взаимодействие между микросервисами и монолитом (при желании с помощью брокера сообщений), чтобы постепенно перенести функциональность из монолита в микросервисы. 

В результате у вас должны быть созданы Dockerfiles и docker-compose для запуска микросервисов.