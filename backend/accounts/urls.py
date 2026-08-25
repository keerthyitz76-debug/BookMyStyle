from django.urls import path
from .views import RegisterView,  login_View

urlpatterns = [
    path("auth/register/", RegisterView.as_view()),
    path("auth/login/", login_View),
]