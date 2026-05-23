from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    jwt_secret: str = "dev-secret-change-in-production-32chars"
    jwt_algorithm: str = "HS256"
    access_token_expire_minutes: int = 60
    environment: str = "development"
    allowed_origins: list[str] = ["http://localhost:5174"]
    port: int = 8002

    model_config = SettingsConfigDict(
        env_prefix="SYNTHETIQ_",
        env_file=".env",
        extra="ignore",
    )


settings = Settings()
