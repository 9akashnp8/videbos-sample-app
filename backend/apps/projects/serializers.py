from rest_framework import serializers
from apps.accounts.serializers import UserSerializer
from .models import Project


class ProjectSerializer(serializers.ModelSerializer):
    created_by = UserSerializer(read_only=True)
    members = UserSerializer(many=True, read_only=True)
    member_ids = serializers.PrimaryKeyRelatedField(
        many=True,
        write_only=True,
        source='members',
        queryset=__import__('apps.accounts.models', fromlist=['User']).User.objects.all(),
        required=False,
    )
    task_count = serializers.SerializerMethodField()

    class Meta:
        model = Project
        fields = [
            'id', 'name', 'description', 'color', 'identifier',
            'created_by', 'members', 'member_ids', 'task_count',
            'created_at', 'updated_at',
        ]
        read_only_fields = ['id', 'created_by', 'created_at', 'updated_at']

    def get_task_count(self, obj):
        return obj.tasks.count()

    def create(self, validated_data):
        members = validated_data.pop('members', [])
        project = Project.objects.create(
            created_by=self.context['request'].user,
            **validated_data,
        )
        project.members.set(members)
        project.members.add(self.context['request'].user)
        return project


class ProjectListSerializer(serializers.ModelSerializer):
    task_count = serializers.SerializerMethodField()
    created_by = UserSerializer(read_only=True)

    class Meta:
        model = Project
        fields = ['id', 'name', 'description', 'color', 'identifier', 'created_by', 'task_count', 'created_at']

    def get_task_count(self, obj):
        return obj.tasks.count()
