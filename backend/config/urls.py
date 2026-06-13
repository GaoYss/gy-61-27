from django.contrib import admin
from django.urls import include, path
from rest_framework.routers import DefaultRouter

from access.views import AlarmViewSet, DeviceViewSet, DoorLogViewSet, NotificationViewSet, StatsView, VisitorPassViewSet


router = DefaultRouter()
router.register("devices", DeviceViewSet, basename="device")
router.register("visitors", VisitorPassViewSet, basename="visitor")
router.register("alarms", AlarmViewSet, basename="alarm")
router.register("door-logs", DoorLogViewSet, basename="door-log")
router.register("notifications", NotificationViewSet, basename="notification")

urlpatterns = [
    path("admin/", admin.site.urls),
    path("api/stats/", StatsView.as_view(), name="stats"),
    path("api/", include(router.urls)),
]
