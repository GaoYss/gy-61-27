from django.db.models.signals import post_save
from django.dispatch import receiver

from .models import DoorOpenLog, VisitorNotification


@receiver(post_save, sender=DoorOpenLog)
def create_visitor_notification(sender, instance, created, **kwargs):
    if not created:
        return
    if instance.opener_type != DoorOpenLog.OpenerType.VISITOR:
        return
    if instance.result != DoorOpenLog.Result.SUCCESS:
        return
    if not instance.visitor_pass:
        return
    if VisitorNotification.objects.filter(door_log=instance).exists():
        return

    visitor_pass = instance.visitor_pass
    VisitorNotification.objects.create(
        visitor_pass=visitor_pass,
        door_log=instance,
        notification_type=VisitorNotification.NotificationType.VISITOR_ARRIVAL,
        title=f"访客 {visitor_pass.visitor_name} 已到访",
        message=(
            f"访客 {visitor_pass.visitor_name} 已通过「{instance.device.name}」成功开门，"
            f"拜访事由：{visitor_pass.reason}。"
        ),
        recipient=visitor_pass.host_name,
    )
