from django.urls import path
from rest_framework import serializers, status
from rest_framework.response import Response
from rest_framework.views import APIView

from catalog import published_notices


class NoticeSerializer(serializers.Serializer):
    slug = serializers.CharField()
    locale = serializers.CharField()
    title = serializers.CharField()
    summary = serializers.CharField()


class NoticeList(APIView):
    def get(self, request, locale):
        try:
            notices = published_notices(locale)
        except ValueError:
            return Response({"detail": "Unsupported locale"}, status=status.HTTP_400_BAD_REQUEST)
        return Response(NoticeSerializer(notices, many=True).data)


urlpatterns = [path("api/notices/<str:locale>/", NoticeList.as_view())]
