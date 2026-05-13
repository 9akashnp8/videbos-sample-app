from rest_framework import viewsets, permissions, status
from rest_framework.decorators import action
from rest_framework.response import Response
from drf_spectacular.utils import extend_schema, extend_schema_view
from .models import Project
from .serializers import ProjectSerializer, ProjectListSerializer


@extend_schema_view(
    list=extend_schema(tags=['projects'], summary='List all projects for the current user'),
    create=extend_schema(tags=['projects'], summary='Create a new project'),
    retrieve=extend_schema(tags=['projects'], summary='Get project details'),
    update=extend_schema(tags=['projects'], summary='Update a project'),
    partial_update=extend_schema(tags=['projects'], summary='Partially update a project'),
    destroy=extend_schema(tags=['projects'], summary='Delete a project'),
)
class ProjectViewSet(viewsets.ModelViewSet):
    permission_classes = [permissions.IsAuthenticated]

    def get_queryset(self):
        return Project.objects.filter(
            members=self.request.user
        ).select_related('created_by').prefetch_related('members').distinct()

    def get_serializer_class(self):
        if self.action == 'list':
            return ProjectListSerializer
        return ProjectSerializer

    @extend_schema(tags=['projects'], summary='List members of a project')
    @action(detail=True, methods=['get'])
    def members(self, request, pk=None):
        from apps.accounts.serializers import UserSerializer
        project = self.get_object()
        serializer = UserSerializer(project.members.all(), many=True)
        return Response(serializer.data)

    @extend_schema(tags=['projects'], summary='Add a member to a project')
    @action(detail=True, methods=['post'], url_path='members/add')
    def add_member(self, request, pk=None):
        from apps.accounts.models import User
        from apps.accounts.serializers import UserSerializer
        project = self.get_object()
        user_id = request.data.get('user_id')
        try:
            user = User.objects.get(pk=user_id)
            project.members.add(user)
            return Response(UserSerializer(user).data, status=status.HTTP_201_CREATED)
        except User.DoesNotExist:
            return Response({'detail': 'User not found.'}, status=status.HTTP_404_NOT_FOUND)
