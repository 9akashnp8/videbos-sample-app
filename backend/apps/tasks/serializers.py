from rest_framework import serializers
from apps.accounts.serializers import UserSerializer
from .models import Task


class TaskSerializer(serializers.ModelSerializer):
    assignee = UserSerializer(read_only=True)
    assignee_id = serializers.PrimaryKeyRelatedField(
        write_only=True,
        source='assignee',
        queryset=__import__('apps.accounts.models', fromlist=['User']).User.objects.all(),
        required=False,
        allow_null=True,
    )
    created_by = UserSerializer(read_only=True)

    class Meta:
        model = Task
        fields = [
            'id', 'title', 'description', 'status', 'priority',
            'project', 'assignee', 'assignee_id', 'created_by',
            'due_date', 'order', 'created_at', 'updated_at',
        ]
        read_only_fields = ['id', 'created_by', 'created_at', 'updated_at']

    def create(self, validated_data):
        return Task.objects.create(
            created_by=self.context['request'].user,
            **validated_data,
        )


class TaskStatusUpdateSerializer(serializers.ModelSerializer):
    class Meta:
        model = Task
        fields = ['status', 'order']


class TaskListSerializer(serializers.ModelSerializer):
    assignee = UserSerializer(read_only=True)

    class Meta:
        model = Task
        fields = ['id', 'title', 'status', 'priority', 'assignee', 'due_date', 'order', 'created_at']
