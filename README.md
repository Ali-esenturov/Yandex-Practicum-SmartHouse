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

Temperature_api service был подключен и я тестировал его как было описано здесь,
но в последующем я убрал его из зависимостей монолита smart_home так как для получения
текущих данных я использовал telemetry-service


# **Задание 6. Разработка MVP**

Реализована интеграция монолита с необходимыми эндпоинтами микросервисов
Для получения/создания/обновления/удаления датчиков используется sensors-service
Для получения текущих данных о датчиках реализовано взаимодействие с telemetry-service
Отправка комманд (управление датчиком) производится через commands-executor

Ввиду привязки датчиков к userId некоторые эндпоинты монолита были обновлены:
- `GET /health` - Health check
- `GET /api/v1/by-user-id/:userId` - Get all sensors by user
- `GET /api/v1/sensors/:id` - Get a specific sensor
- `POST /api/v1/sensors` - Create a new sensor
- `PUT /api/v1/sensors/:id` - Update a sensor
- `DELETE /api/v1/sensors/:id` - Delete a sensor
- `PATCH /api/v1/sensors/:id/value` - Update a sensor's value and status

users-service не был реализован, поэтому необходимо использовать рандомный uuid
и подставлять его в соответствующие параметры запросов 

Все микросервисы можно тестировать автономно через прямые запросы (в обход монолита)
Файлы, описывающие их API находятся в папке swagger

Postman collection для удобства тестирования вложен в корневую папку репозитория