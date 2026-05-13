from rest_framework import viewsets, permissions, status
from rest_framework.decorators import action
from rest_framework.response import Response
from drf_spectacular.utils import extend_schema, extend_schema_view
from .models import Task
from .serializers import TaskSerializer, TaskListSerializer, TaskStatusUpdateSerializer


@extend_schema_view(
    list=extend_schema(tags=['tasks'], summary='List tasks for a project'),
    create=extend_schema(tags=['tasks'], summary='Create a task'),
    retrieve=extend_schema(tags=['tasks'], summary='Get task details'),
    update=extend_schema(tags=['tasks'], summary='Update a task'),
    partial_update=extend_schema(tags=['tasks'], summary='Partially update a task'),
    destroy=extend_schema(tags=['tasks'], summary='Delete a task'),
)
class TaskViewSet(viewsets.ModelViewSet):
    permission_classes = [permissions.IsAuthenticated]

    def get_queryset(self):
        user = self.request.user
        qs = Task.objects.filter(
            project__members=user
        ).select_related('project', 'assignee', 'created_by').distinct()

        project_id = self.request.query_params.get('project')
        if project_id:
            qs = qs.filter(project_id=project_id)

        status_filter = self.request.query_params.get('status')
        if status_filter:
            qs = qs.filter(status=status_filter)

        assignee_id = self.request.query_params.get('assignee')
        if assignee_id:
            qs = qs.filter(assignee_id=assignee_id)

        return qs

    def get_serializer_class(self):
        if self.action == 'list':
            return TaskListSerializer
        if self.action == 'update_status':
            return TaskStatusUpdateSerializer
        return TaskSerializer

    @extend_schema(
        tags=['tasks'],
        summary='Update task status and order',
        request=TaskStatusUpdateSerializer,
        responses={200: TaskSerializer},
    )
    @action(detail=True, methods=['patch'], url_path='status')
    def update_status(self, request, pk=None):
        task = self.get_object()
        serializer = TaskStatusUpdateSerializer(task, data=request.data, partial=True)
        serializer.is_valid(raise_exception=True)
        serializer.save()
        return Response(TaskSerializer(task, context={'request': request}).data)
